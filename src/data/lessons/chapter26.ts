import { Chapter } from "@/types/lesson";

export const chapter26: Chapter = {
  id: 26,
  title: "モジュールシステム",
  phase: 3,
  description: "Java Platform Module System",
  sections: [
    {
      id: "26-1",
      title: "モジュールシステム概要",
      content: `## モジュールシステム概要

Java 9 で導入された JPMS（Java Platform Module System）です。

### モジュールとは

パッケージをグループ化し、明示的な依存関係とアクセス制御を提供する仕組みです。

### モジュールの利点

- **強力なカプセル化**: 公開するパッケージを明示的に指定
- **明確な依存関係**: 必要なモジュールを宣言
- **信頼性**: コンパイル時・起動時に依存関係を検証
- **カスタムランタイム**: jlink で必要なモジュールだけを含むJREを作成

### モジュールの構造

\`\`\`
myapp/
├── module-info.java
└── com/
    └── example/
        └── myapp/
            └── Main.java
\`\`\``
    },
    {
      id: "26-2",
      title: "module-info.javaの記述",
      content: `## module-info.java の記述

モジュールのルートに配置する記述子ファイルです。

\`\`\`java
// module-info.java
module com.example.myapp {
    // 依存モジュールの宣言
    requires java.sql;
    requires java.logging;

    // パッケージの公開
    exports com.example.myapp.api;
    exports com.example.myapp.model;
}
\`\`\`

### モジュール宣言のキーワード

| キーワード | 説明 |
|---|---|
| module | モジュールの定義 |
| requires | 依存モジュールの宣言 |
| exports | パッケージの公開 |
| opens | リフレクション用にパッケージを公開 |
| uses | サービスの利用宣言 |
| provides | サービスの提供宣言 |

### コンパイルと実行

\`\`\`bash
# コンパイル
javac -d out --module-source-path src \\
    src/com.example.myapp/module-info.java \\
    src/com.example.myapp/com/example/myapp/Main.java

# 実行
java --module-path out -m com.example.myapp/com.example.myapp.Main
\`\`\``
    },
    {
      id: "26-3",
      title: "exportsとrequires",
      content: `## exports と requires

### exports: パッケージの公開

\`\`\`java
module com.example.lib {
    // 全モジュールに公開
    exports com.example.lib.api;

    // 特定モジュールにのみ公開
    exports com.example.lib.internal to com.example.app;
}
\`\`\`

### requires: 依存関係の宣言

\`\`\`java
module com.example.app {
    requires com.example.lib;

    // 推移的依存: このモジュールに依存するモジュールも
    // com.example.lib を使える
    requires transitive com.example.lib;

    // 静的依存: コンパイル時のみ必要
    requires static lombok;
}
\`\`\`

### opens: リフレクションアクセス

\`\`\`java
module com.example.app {
    // 特定パッケージをリフレクションに公開
    opens com.example.app.model;

    // 特定モジュールにのみ公開
    opens com.example.app.internal to com.google.gson;
}

// モジュール全体を公開
open module com.example.app {
    // 全パッケージがリフレクションに公開
}
\`\`\``
    },
    {
      id: "26-4",
      title: "サービスプロバイダ",
      content: `## サービスプロバイダ

モジュール間の疎結合を実現するサービスローダーの仕組みです。

### サービスインターフェース

\`\`\`java
// service-api モジュール
module com.example.service.api {
    exports com.example.service;
}

package com.example.service;
public interface MessageService {
    String getMessage();
}
\`\`\`

### サービス提供者

\`\`\`java
// service-impl モジュール
module com.example.service.impl {
    requires com.example.service.api;
    provides com.example.service.MessageService
        with com.example.service.impl.HelloService;
}

package com.example.service.impl;
public class HelloService implements MessageService {
    public String getMessage() {
        return "Hello from module!";
    }
}
\`\`\`

### サービス利用者

\`\`\`java
module com.example.app {
    requires com.example.service.api;
    uses com.example.service.MessageService;
}

ServiceLoader<MessageService> loader =
    ServiceLoader.load(MessageService.class);
for (MessageService service : loader) {
    System.out.println(service.getMessage());
}
\`\`\``
    },
    {
      id: "26-5",
      title: "モジュール移行と互換性",
      content: `## モジュール移行と互換性

### 無名モジュール（Unnamed Module）

モジュール化されていないJARは無名モジュールとして扱われます。

\`\`\`
classpath 上のJAR → 無名モジュール
- 全パッケージをexports
- 全モジュールをrequires
- 他のモジュールからrequiresできない
\`\`\`

### 自動モジュール（Automatic Module）

モジュールパスに置いたモジュール化されていないJARです。

\`\`\`
module-path 上のJAR（module-info.javaなし） → 自動モジュール
- JAR名からモジュール名を自動生成
- 全パッケージをexports
- 他のモジュールからrequires可能
\`\`\`

### 段階的な移行戦略

1. **ボトムアップ**: 依存が少ないライブラリから順にモジュール化
2. **トップダウン**: アプリケーションからモジュール化し、依存を自動モジュールとして利用

### jlink によるカスタムランタイム

\`\`\`bash
jlink --module-path $JAVA_HOME/jmods:out \\
      --add-modules com.example.app \\
      --output custom-runtime

# 最小限のJREが生成される
./custom-runtime/bin/java -m com.example.app/com.example.app.Main
\`\`\`

> **試験ポイント**: 無名モジュールと自動モジュールの違い、requires transitive の推移的依存の動作を理解しましょう。`
    }
  ]
};
