# Lambda ARN Runtime Examples

このプロジェクトは、AWS CDKを使用してLambda関数を作成・デプロイする例を示しています。

## プロジェクト構成

```
lambda-arn-runtime-examples/
├── bin/                          # CDKアプリのエントリーポイント
├── lib/                          # CDKスタック定義
│   └── lambda-arn-runtime-examples-stack.ts
├── lambda/                       # Lambda関数のソースコード
│   └── hello-world.js           # Node.js Lambda関数
├── test/                        # テストファイル
├── cdk.json                     # CDK設定
└── package.json                 # プロジェクト依存関係
```

## 含まれるリソース

- **Node.js Lambda関数**: `hello-world.js` - 基本的なHTTPレスポンスを返す

## セットアップ

1. 依存関係のインストール:
   ```bash
   npm install
   ```

2. AWSクレデンシャルの設定:
   ```bash
   aws configure
   ```

3. CDKをブートストラップ（初回のみ）:
   ```bash
   npx cdk bootstrap
   ```

## デプロイ

1. TypeScriptのコンパイル:
   ```bash
   npm run build
   ```

2. CDKテンプレートの確認:
   ```bash
   npx cdk diff
   ```

3. スタックのデプロイ:
   ```bash
   npx cdk deploy
   ```

デプロイ完了後、以下の出力が表示されます：
- `NodeJsLambdaArn`: Node.js Lambda関数のARN

## 使用方法

デプロイ後、AWS ConsoleまたはCLIを使用してLambda関数をテストできます：

```bash
# AWS CLIでLambda関数を呼び出し
aws lambda invoke --function-name <function-name> --payload '{}' response.json
```

## クリーンアップ

リソースを削除するには：

```bash
npx cdk destroy
```

## 有用なコマンド

* `npm run build`   - TypeScriptをJavaScriptにコンパイル
* `npm run watch`   - 変更を監視してコンパイル
* `npm run test`    - Jestユニットテストを実行
* `npx cdk deploy`  - スタックをAWSアカウント/リージョンにデプロイ
* `npx cdk diff`    - デプロイ済みスタックと現在の状態を比較
* `npx cdk synth`   - 合成されたCloudFormationテンプレートを出力

## Lambda関数のカスタマイズ

### Node.js Lambda関数
`lambda/hello-world.js`を編集して、ビジネスロジックを追加できます。

### 新しいLambda関数の追加
1. `lambda/`ディレクトリに新しいファイルを作成
2. `lib/lambda-arn-runtime-examples-stack.ts`でLambda関数を定義
