import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';
import { Cart, CartItem } from '../cart/models';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        // Get database credentials from AWS Secrets Manager
        const secretArn = configService.get('DB_SECRET_ARN');
        let username = 'postgres';
        let password = '';

        if (secretArn) {
          try {
            const client = new SecretsManagerClient({
              region: process.env.AWS_REGION || 'us-east-1',
            });
            const command = new GetSecretValueCommand({ SecretId: secretArn });
            const response = await client.send(command);
            const credentials = JSON.parse(response.SecretString || '{}');
            username = credentials.username || 'postgres';
            password = credentials.password || '';
          } catch (error) {
            console.error('Failed to retrieve database credentials:', error);
          }
        }

        return {
          type: 'postgres',
          host: configService.get('DB_HOST'),
          port: parseInt(configService.get('DB_PORT') || '5432', 10),
          username,
          password,
          database: configService.get('DB_NAME'),
          entities: [Cart, CartItem],
          synchronize: configService.get('NODE_ENV') === 'development',
          logging: configService.get('NODE_ENV') === 'development',
        };
      },
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}