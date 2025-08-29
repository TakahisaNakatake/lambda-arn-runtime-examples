import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';
import * as path from 'path';

/**
 * Lambda ARN Runtime Examples Stack
 * 
 * このスタックは、カスタムランタイムARNを使用したLambda関数の例を提供します。
 * runtimeManagementModeを使用して、指定されたランタイムARNでLambda関数を実行します。
 */
export class LambdaArnRuntimeExamplesStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // カスタムランタイムARNを指定したNode.js Lambda 関数
    // runtimeManagementMode.manual()を使用することで、
    // 指定されたARNのカスタムランタイムでLambda関数を実行
    const nodeJsLambda = new lambda.Function(this, 'HelloWorldLambda', {
      // ベースランタイム: Node.js 20.x
      runtime: lambda.Runtime.NODEJS_20_X,

      // ハンドラー関数の指定
      handler: 'hello-world.handler',

      // Lambda関数のソースコード（lambdaディレクトリからアセット化）
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),

      // カスタムランタイムARNの指定
      // 手動管理モードで特定のランタイムバージョンを指定
      runtimeManagementMode: lambda.RuntimeManagementMode.manual('arn:aws:lambda:ap-northeast-1::runtime:3cc38a00649d3324b5761bccca5fb52a862c8db1c1b85f796b7692836ee6baef'),

      // リソース設定
      memorySize: 128,                        // メモリサイズ: 128MB
      timeout: cdk.Duration.seconds(30),      // タイムアウト: 30秒

      // 環境変数の設定
      environment: {
        ENV: 'development'                    // 実行環境の識別用
      }
    });

    // CloudFormation出力設定
    // デプロイ後にLambda関数のARNを出力し、他のスタックから参照可能にする
    new cdk.CfnOutput(this, 'NodeJsLambdaArn', {
      value: nodeJsLambda.functionArn,
      description: 'Node.js Lambda function ARN',
      exportName: 'NodeJsLambdaArn'           // 他のスタックからインポート可能
    });
  }
}
