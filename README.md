# nodejs-aws-cart-api

## CloudX: AWS Practitioner for JS

### Assignment 8 - Integration with RDS

#### Tasks - what was done

- Cart Service template was forked, cloned, and the NestJS application was run successfully
- CDK project was created with Lambda function to run the NestJS app with API Gateway integration
- PostgreSQL RDS instance was created using CDK with default configurations, and VPC/security groups were configured for connectivity
- Cart and Cart Item models were implemented using TypeORM with environment variables for DB connection securely passed to the Lambda function
- frontend api path for cart was updated
- environment variables for db credentials managed by @nestjs/config

## Contact me before review to redeploy service and update frontend application path 

## Installation

```bash
npm install
```



## Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```


## Test

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

### Create user and get auth token

register user with `POST` http://localhost:4000/api/auth/register

Body:
```json
{
  "name": "your_github_login",
  "password": "TEST_PASSWORD"
}
```

**get token** with `POST` http://localhost:4000/api/auth/login

Body
```json
{
  "username": "your_github_login",
  "password": "TEST_PASSWORD"
}
```
Response
```json
{
  "token_type": "Basic",
  "access_token": "eW91ckdpdGh1YkxvZ2luOlRFU1RfUEFTU1dPUkQ="
}

```

**Or you can do it with bash script, make sure you have installed `curl` in your system**

Put content of env.example to .env and **update credentials**:
```bash
cat env.example > .env
```

Create user and get token
```bash
./get-token.sh
```
if command failed make script executable
```bash
chmod +x ./get-token.sh
```

