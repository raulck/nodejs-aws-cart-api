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

# Welcome to your CDK TypeScript project

This is a blank project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `npx cdk deploy`  deploy this stack to your default AWS account/region
* `npx cdk diff`    compare deployed stack with current state
* `npx cdk synth`   emits the synthesized CloudFormation template
