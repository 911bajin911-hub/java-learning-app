import { Exercise } from "@/types/exercise";

export const chapter26Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "26-mc-1",
    question:
      "Javaモジュールシステム（JPMS）について正しい説明をすべて選びなさい。",
    options: [
      "Java 9で導入された",
      "module-info.javaファイルでモジュールを定義する",
      "モジュールはパッケージの公開範囲を制御できる",
      "モジュールシステムの使用は必須である",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Java Platform Module System（JPMS）はJava 9で導入されました。module-info.javaファイルでモジュールの宣言を行い、exportsで公開するパッケージを制御できます。モジュールシステムの使用は任意であり、従来のクラスパスベースの開発も引き続きサポートされています（unnamed module）。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-2",
    question:
      "次のmodule-info.javaについて正しいものをすべて選びなさい。\n```java\nmodule com.example.app {\n    requires java.sql;\n    requires transitive java.logging;\n    exports com.example.app.api;\n    opens com.example.app.model to com.example.framework;\n}\n```",
    options: [
      "このモジュールはjava.sqlモジュールに依存している",
      "requires transitiveにより、このモジュールに依存するモジュールもjava.loggingを利用できる",
      "com.example.app.apiパッケージは他のモジュールからアクセス可能である",
      "opensにより、com.example.app.modelはcom.example.frameworkからリフレクションでアクセス可能になる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "requiresはモジュールの依存関係を宣言します。requires transitiveは推移的依存を宣言し、このモジュールを利用するモジュールもjava.loggingを自動的に利用可能になります。exportsはパッケージを他のモジュールに公開します。opensはリフレクションアクセスを許可する宣言で、toで対象モジュールを制限できます。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-3",
    question:
      "モジュールシステムのexportsとopensの違いについて正しいものをすべて選びなさい。",
    options: [
      "exportsはコンパイル時と実行時の通常アクセスを許可する",
      "opensは実行時のリフレクションアクセスを許可する",
      "exportsしたパッケージは自動的にリフレクションアクセスも許可される",
      "opensはコンパイル時のアクセスは許可しない（exportsされていない場合）",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "exportsはコンパイル時・実行時の通常のアクセス（public型へのアクセス）を許可しますが、リフレクションによるアクセスは許可しません。opensはリフレクションアクセスを許可しますが、コンパイル時の直接アクセスは許可しません（exportsも必要）。両方が必要な場合は、exportsとopensの両方を記述します。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-4",
    question:
      "モジュールシステムのサービス（ServiceLoader）について正しい説明をすべて選びなさい。",
    options: [
      "providesキーワードでサービスの実装を宣言する",
      "usesキーワードでサービスの利用を宣言する",
      "provides ... with構文でインターフェースと実装クラスを紐付ける",
      "ServiceLoader.load()で実行時にサービス実装を検索・取得できる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "モジュールシステムのサービスメカニズムでは、provides A with Bで「インターフェースAの実装としてBを提供する」と宣言し、uses Aで「インターフェースAの実装を利用する」と宣言します。ServiceLoader.load(A.class)で実行時に利用可能な実装を動的に検索・取得でき、疎結合なアーキテクチャを実現できます。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-5",
    question:
      "モジュールの移行戦略について正しいものをすべて選びなさい。",
    options: [
      "unnamed moduleはモジュールパス上にないJARファイルのコードを含む",
      "automatic moduleはモジュールパス上にあるがmodule-info.javaがないJARである",
      "automatic moduleのモジュール名はJARファイル名から自動的に決定される",
      "ボトムアップ移行では依存関係の底部から順にモジュール化する",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "unnamed moduleはクラスパス上のすべてのコードが属するモジュールです。automatic moduleはモジュールパス上のmodule-info.javaを持たないJARで、名前はJARファイル名（またはManifestのAutomatic-Module-Name）から決定されます。ボトムアップ移行は依存関係グラフの最下層（依存されるライブラリ）から順にモジュール化していく戦略です。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-1",
    description:
      "モジュール定義ファイルを完成させてください。このモジュールはjava.sqlに依存し、apiパッケージを公開し、modelパッケージをリフレクション用に開放します。",
    code: `______ com.example.myapp {
    ______ java.sql;
    ______ com.example.myapp.api;
    ______ com.example.myapp.model;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["module"] },
      { id: "b2", acceptedAnswers: ["requires"] },
      { id: "b3", acceptedAnswers: ["exports"] },
      { id: "b4", acceptedAnswers: ["opens"] },
    ],
    explanation:
      "moduleキーワードでモジュールを宣言します。requiresで依存モジュールを指定し、exportsで他のモジュールに公開するパッケージを指定します。opensはリフレクションアクセスを許可するパッケージを指定します。これらの宣言はmodule-info.javaファイルに記述します。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-2",
    description:
      "サービスプロバイダとサービス利用者のモジュール定義を完成させてください。",
    code: `// サービスプロバイダモジュール
module com.example.provider {
    requires com.example.api;
    ______ com.example.api.MessageService
        ______ com.example.provider.MessageServiceImpl;
}

// サービス利用者モジュール
module com.example.consumer {
    requires com.example.api;
    ______ com.example.api.MessageService;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["provides"] },
      { id: "b2", acceptedAnswers: ["with"] },
      { id: "b3", acceptedAnswers: ["uses"] },
    ],
    explanation:
      "provides A with Bは「インターフェースAの実装としてクラスBを提供する」という宣言です。uses Aは「インターフェースAの実装をServiceLoaderで検索・利用する」という宣言です。この仕組みにより、プロバイダと利用者が直接依存せず、インターフェースのみを通じて疎結合に連携できます。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-3",
    description:
      "requires transitiveを使ったモジュール定義を完成させてください。com.example.coreモジュールに依存するモジュールが、自動的にjava.loggingも利用できるようにします。",
    code: `module com.example.core {
    requires ______ java.logging;
    ______ com.example.core.util;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["transitive"] },
      { id: "b2", acceptedAnswers: ["exports"] },
    ],
    explanation:
      "requires transitiveは推移的依存を宣言します。com.example.coreをrequiresするモジュールは、明示的にrequires java.loggingを書かなくても自動的にjava.loggingモジュールにアクセスできるようになります。これはAPIの一部として公開するモジュールの依存関係を伝播させたい場合に使います。",
  },
  {
    type: "code_writing",
    id: "26-cw-1",
    description:
      "以下の要件を満たすmodule-info.javaファイルを3つ書いてください。\n\n1. com.example.api モジュール: com.example.api パッケージをエクスポート、MessageServiceインターフェースを定義\n2. com.example.provider モジュール: com.example.apiに依存、MessageServiceの実装を提供\n3. com.example.app モジュール: com.example.apiに依存、MessageServiceを利用",
    keywords: ["module", "requires", "exports", "provides", "with", "uses"],
    sampleAnswer: `// com.example.api/module-info.java
module com.example.api {
    exports com.example.api;
}

// com.example.provider/module-info.java
module com.example.provider {
    requires com.example.api;
    provides com.example.api.MessageService
        with com.example.provider.MessageServiceImpl;
}

// com.example.app/module-info.java
module com.example.app {
    requires com.example.api;
    uses com.example.api.MessageService;
}`,
    explanation:
      "3つのモジュールで構成されるサービスプロバイダパターンです。apiモジュールはインターフェースを定義してexportsで公開します。providerモジュールはapiに依存し、provides...withで実装を宣言します。appモジュールはapiに依存し、usesでサービスの利用を宣言します。appモジュールはServiceLoader.load(MessageService.class)で実行時にproviderの実装を動的に取得できます。",
  },
  {
    type: "code_writing",
    id: "26-cw-2",
    description:
      "ServiceLoaderを使ってサービス実装を検索・利用するコードを書いてください。MessageServiceインターフェースにはString getMessage()メソッドがあるものとします。見つかったすべての実装のgetMessage()結果を表示してください。",
    starterCode: `import java.util.ServiceLoader;

public class App {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["ServiceLoader", "load", "forEach", "getMessage"],
    sampleAnswer: `import java.util.ServiceLoader;

public class App {
    public static void main(String[] args) {
        ServiceLoader<MessageService> loader = ServiceLoader.load(MessageService.class);
        loader.forEach(service -> {
            System.out.println(service.getMessage());
        });
    }
}`,
    explanation:
      "ServiceLoader.load(インターフェース.class)で、そのインターフェースの利用可能な実装を検索するServiceLoaderを取得します。ServiceLoaderはIterableを実装しているため、forEachやfor-eachループで反復処理できます。モジュールシステムのprovides...with宣言（またはMETA-INF/servicesファイル）で登録された実装が検出されます。この仕組みにより、実装クラスへの直接依存なしにプラグインのような拡張可能な設計が実現できます。",
  },
  // ===== 以下、追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "26-mc-6",
    question:
      "open moduleについて正しい説明をすべて選びなさい。",
    options: [
      "open module宣言はモジュール内のすべてのパッケージをリフレクションに公開する",
      "open moduleでもexportsは別途宣言する必要がある（コンパイル時アクセス用）",
      "open moduleはフレームワーク（Spring、Hibernate等）との互換性を確保するのに便利である",
      "open moduleは個別のopens宣言と同時に使用できる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "open module宣言（open module com.example.app { ... }）はモジュール内のすべてのパッケージをリフレクションに公開します。ただしコンパイル時のアクセスにはexportsが別途必要です。SpringやHibernate等のフレームワークはリフレクションを多用するため、open moduleで一括公開するのが便利です。open moduleと個別のopens宣言は同時に使用できません（冗長なため）。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-7",
    question:
      "jlinkツールについて正しい説明をすべて選びなさい。",
    options: [
      "カスタムランタイムイメージ（JRE）を作成するツールである",
      "アプリケーションが必要なモジュールだけを含むコンパクトなイメージを作成できる",
      "モジュール化されていないアプリケーションにも使用できる",
      "jlinkで作成したイメージはJREなしで配布できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "jlinkはJava 9で導入されたツールで、必要なモジュールだけを含むカスタムランタイムイメージを作成します。これにより配布サイズを大幅に削減でき、作成したイメージはJREをインストールしていない環境でも実行可能です。ただし、jlinkはモジュール化されたアプリケーション（module-info.javaがある）でのみ使用でき、unnamed moduleは対象にできません。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-8",
    question:
      "exports ... to構文について正しいものをすべて選びなさい。",
    options: [
      "特定のモジュールにのみパッケージを公開する限定的なexportsである",
      "exports com.example.internal to com.example.appのように記述する",
      "toで指定されていないモジュールからはアクセスできない",
      "exports toは推移的依存（requires transitive）と同じ効果を持つ",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "exports ... toは修飾付きexportsと呼ばれ、特定のモジュールにのみパッケージを公開します。これにより内部APIを特定のモジュール（例えばテストモジュール）にだけ公開するといった細かいアクセス制御が可能です。toで指定されていないモジュールからは、そのパッケージのpublic型にもアクセスできません。requires transitiveは依存関係の伝播であり、exports toとは異なる概念です。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-9",
    question:
      "automatic moduleの特性について正しいものをすべて選びなさい。",
    options: [
      "すべてのパッケージが自動的にexportsされる",
      "すべてのパッケージが自動的にopensされる（リフレクションアクセス可能）",
      "他のすべてのモジュール（unnamed moduleを含む）を読み取ることができる",
      "Automatic-Module-NameをMANIFEST.MFで指定できる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "automatic moduleはmodule-info.javaがないJARをモジュールパスに置いた場合に生成されるモジュールです。すべてのパッケージが自動的にexports・opensされ、他のすべてのモジュールを読み取れます。モジュール名はMANIFEST.MFのAutomatic-Module-Name属性から決定され、未指定の場合はJARファイル名から自動生成されます。Automatic-Module-Nameの指定が推奨されます。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-10",
    question:
      "unnamed moduleについて正しいものをすべて選びなさい。",
    options: [
      "クラスパス上のすべてのクラスはunnamed moduleに属する",
      "unnamed moduleはすべてのモジュールを読み取ることができる",
      "名前付きモジュールからunnamed moduleのパッケージにアクセスできる",
      "unnamed moduleのパッケージは自動的にすべてexportsされる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "unnamed moduleはクラスパス（--class-path）上のすべてのクラスが属する特殊なモジュールです。すべてのモジュールを読み取ることができ、そのパッケージはすべて自動的にexportsされます。ただし、名前付きモジュールからunnamed moduleへの依存関係は宣言できないため、名前付きモジュールのコードからunnamed moduleのクラスに直接アクセスすることはできません。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-11",
    question:
      "次のmodule-info.javaについて、コンパイルエラーになるものはどれですか？\n```java\nmodule com.example.app {\n    requires java.base;\n    requires com.example.lib;\n    exports com.example.app.internal to com.example.test;\n    provides com.example.lib.Service with com.example.app.ServiceImpl;\n}\n```",
    options: [
      "requires java.baseは冗長だがエラーにはならない",
      "exports ... toの使用がエラーになる",
      "providesでServiceImplがpublicでない場合コンパイルエラーになる",
      "すべて正しくコンパイルエラーは発生しない",
    ],
    correctIndexes: [0],
    explanation:
      "java.baseモジュールはすべてのモジュールが暗黙的にrequiresするため、明示的な宣言は冗長ですがコンパイルエラーにはなりません。exports ... toは正しい構文です。providesのwith句で指定する実装クラスはpublicである必要があり、そうでなければコンパイルエラーになります。また、実装クラスにはpublicな引数なしコンストラクタまたはpublic staticなprovider()メソッドが必要です。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-12",
    question:
      "モジュールの分割パッケージ（split package）問題について正しいものをすべて選びなさい。",
    options: [
      "異なるモジュールが同じパッケージを含むことは禁止されている",
      "分割パッケージはモジュールシステム導入前のクラスパスでは問題にならなかった",
      "分割パッケージがあるとモジュールパスでコンパイル・実行時にエラーになる",
      "分割パッケージの解決策の一つはパッケージ名を変更することである",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "モジュールシステムでは、同じパッケージが複数のモジュールに分散すること（分割パッケージ）は禁止されています。クラスパスの時代は先にロードされた方が優先されるだけでしたが、モジュールシステムではエラーになります。解決策として、パッケージ名の変更、モジュールの統合、または一方をunnamed moduleに残す方法があります。",
  },
  {
    type: "multiple_choice",
    id: "26-mc-13",
    question:
      "コマンドラインオプションとモジュールシステムについて正しいものをすべて選びなさい。",
    options: [
      "--module-path（-p）はモジュールの検索パスを指定する",
      "--module（-m）は実行するメインモジュールとクラスを指定する",
      "--add-readsは実行時にモジュール間の読み取り関係を追加する",
      "--add-opensは実行時にパッケージのリフレクションアクセスを追加する",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "モジュール関連の主要なコマンドラインオプションです。--module-path/-pでモジュールの場所を指定し、--module/-m <モジュール>/<メインクラス>で実行対象を指定します。--add-readsはmodule-info.javaに記述されていない読み取り関係を追加します。--add-opensはリフレクションアクセスを追加し、フレームワークとの互換性問題の解決に使われます。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-4",
    description:
      "open moduleを使ったモジュール定義を完成させてください。すべてのパッケージをリフレクションに公開しつつ、特定のパッケージのみコンパイル時にアクセス可能にします。",
    code: `______ module com.example.webapp {
    requires java.sql;
    requires java.logging;
    ______ com.example.webapp.api;
    ______ com.example.webapp.dto;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["open"] },
      { id: "b2", acceptedAnswers: ["exports"] },
      { id: "b3", acceptedAnswers: ["exports"] },
    ],
    explanation:
      "open module宣言はモジュール内のすべてのパッケージをリフレクションに自動公開します。SpringやJackson等のフレームワークがリフレクションを使ってDI（依存性注入）やシリアライゼーションを行う場合に便利です。ただしコンパイル時のアクセスにはexportsが必要なので、APIとして公開するパッケージは個別にexportsを記述します。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-5",
    description:
      "jdepsツールを使ってモジュール依存関係を解析するコマンドを完成させてください。",
    code: `# JARファイルのモジュール依存関係を解析
______ --module-path libs -s myapp.jar

# 自動モジュール名の候補を表示
______ --______-module-name mylib.jar

# モジュールパスを指定してアプリケーションを実行
java --______-path mods -______ com.example.app/com.example.app.Main`,
    blanks: [
      { id: "b1", acceptedAnswers: ["jdeps"] },
      { id: "b2", acceptedAnswers: ["jdeps"] },
      { id: "b3", acceptedAnswers: ["generate"] },
      { id: "b4", acceptedAnswers: ["module"] },
      { id: "b5", acceptedAnswers: ["m", "module"] },
    ],
    explanation:
      "jdepsはJavaクラスの依存関係を解析するツールです。-sオプションで依存関係のサマリーを表示します。--generate-module-nameは指定JARに対する自動モジュール名の候補を生成します。javaコマンドでは--module-path（-p）でモジュールパスを指定し、--module（-m）でメインモジュールとクラスを指定して実行します。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-6",
    description:
      "コマンドラインからモジュールの制約を緩和するオプションを完成させてください。",
    code: `# モジュールAがモジュールBを読み取れるようにする
java --add-______=A=B -m myapp/com.example.Main

# パッケージpkgをモジュールBに対してリフレクション公開する
java --add-______=A/pkg=B -m myapp/com.example.Main

# パッケージpkgをモジュールBに対してエクスポートする
java --add-______=A/pkg=B -m myapp/com.example.Main`,
    blanks: [
      { id: "b1", acceptedAnswers: ["reads"] },
      { id: "b2", acceptedAnswers: ["opens"] },
      { id: "b3", acceptedAnswers: ["exports"] },
    ],
    explanation:
      "--add-readsはmodule-info.javaに宣言されていない読み取り関係を追加します。--add-opensは実行時にパッケージのリフレクションアクセスを許可し、既存フレームワークとの互換性問題の解決に使われます。--add-exportsはパッケージのコンパイル時・実行時アクセスを追加します。これらはmodule-info.javaを変更できない場合の一時的な回避策として使用し、恒久的にはmodule-info.javaの修正が望ましいです。",
  },
  {
    type: "fill_in_blank",
    id: "26-fb-7",
    description:
      "ServiceLoaderのstream APIを使ってサービスプロバイダを遅延ロードするコードを完成させてください。",
    code: `ServiceLoader<Plugin> loader = ServiceLoader.______(Plugin.class);

// stream APIでプロバイダを遅延フィルタリング
Optional<Plugin> highPriority = loader.______()
    .______(provider -> {
        // providerからServiceLoader.Providerのメタ情報を取得
        Class<? extends Plugin> type = provider.type();
        return type.isAnnotationPresent(HighPriority.class);
    })
    .map(ServiceLoader.Provider::______)
    .findFirst();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["load"] },
      { id: "b2", acceptedAnswers: ["stream"] },
      { id: "b3", acceptedAnswers: ["filter"] },
      { id: "b4", acceptedAnswers: ["get"] },
    ],
    explanation:
      "ServiceLoader.stream()はJava 9で追加されたメソッドで、ServiceLoader.Provider<S>のStreamを返します。Provider.type()でインスタンス化せずにクラス情報を取得でき、条件に合うプロバイダだけをProvider.get()でインスタンス化する遅延ロードが可能です。これによりすべてのサービス実装をロードせずに必要なものだけを取得できるため、パフォーマンスが向上します。",
  },
  {
    type: "code_writing",
    id: "26-cw-3",
    description:
      "トップダウン移行戦略を説明するために、以下のシナリオのmodule-info.javaとコンパイル・実行コマンドを書いてください。\n\nアプリケーション（com.example.app）がモジュール化されたライブラリ（com.example.util）と、まだモジュール化されていないサードパーティJAR（legacy-lib.jar）に依存している状況です。legacy-lib.jarを自動モジュールとして扱ってください。",
    keywords: ["module", "requires", "automatic module", "module-path", "class-path"],
    sampleAnswer: `// com.example.util/module-info.java（モジュール化済みライブラリ）
module com.example.util {
    exports com.example.util;
}

// com.example.app/module-info.java（アプリケーション）
module com.example.app {
    requires com.example.util;
    requires legacy.lib;  // 自動モジュール名（JARファイル名から生成）
}

// コンパイルコマンド
// legacy-lib.jarをモジュールパスに置くことで自動モジュールとして扱う
// javac --module-path libs:mods -d out --module-source-path src -m com.example.app

// 実行コマンド
// java --module-path libs:out -m com.example.app/com.example.app.Main

// legacy-lib.jarのAutomatic-Module-Nameを確認
// jar --describe-module --file=libs/legacy-lib.jar

// より安全にするため、legacy-lib.jarのMANIFEST.MFに以下を追加推奨:
// Automatic-Module-Name: legacy.lib`,
    explanation:
      "トップダウン移行ではアプリケーション（最上位）から先にモジュール化し、未モジュール化のライブラリは自動モジュールとしてモジュールパスに配置します。自動モジュール名はJARファイル名から生成されますが、Automatic-Module-Nameをマニフェストに設定することで安定した名前を確保できます。トップダウン移行は素早くモジュール化を始められますが、自動モジュールへの依存が残るため、最終的にはすべてのライブラリのモジュール化が望ましいです。",
  },
  {
    type: "code_writing",
    id: "26-cw-4",
    description:
      "jlinkを使ってカスタムランタイムイメージを作成するための一連のコマンドと、対応するmodule-info.javaを書いてください。アプリケーションはcom.example.appモジュールで、java.baseとjava.loggingのみに依存するシンプルなCLIツールです。",
    starterCode: `// module-info.javaとjlinkコマンドを書いてください
`,
    keywords: ["jlink", "module-path", "add-modules", "output", "launcher"],
    sampleAnswer: `// com.example.app/module-info.java
module com.example.app {
    requires java.logging;
    // java.base は暗黙的にrequiresされる
}

// com.example.app/com/example/app/Main.java
// package com.example.app;
// import java.util.logging.*;
// public class Main {
//     private static final Logger logger = Logger.getLogger(Main.class.getName());
//     public static void main(String[] args) {
//         logger.info("アプリケーション開始");
//         System.out.println("Hello from custom runtime!");
//         logger.info("アプリケーション終了");
//     }
// }

// 1. コンパイル
// javac -d out --module-source-path src -m com.example.app

// 2. JARファイル作成
// jar --create --file=mods/com.example.app.jar --main-class=com.example.app.Main -C out/com.example.app .

// 3. jlinkでカスタムランタイムイメージ作成
// jlink --module-path mods:$JAVA_HOME/jmods \\
//     --add-modules com.example.app \\
//     --output myapp-runtime \\
//     --launcher myapp=com.example.app/com.example.app.Main \\
//     --compress=2 \\
//     --no-header-files \\
//     --no-man-pages

// 4. カスタムランタイムで実行
// ./myapp-runtime/bin/myapp

// 5. イメージに含まれるモジュールを確認
// ./myapp-runtime/bin/java --list-modules`,
    explanation:
      "jlinkはモジュール化されたアプリケーションから最小限のランタイムイメージを作成します。--module-pathでアプリケーションとJDKのモジュールを指定し、--add-modulesで含めるルートモジュールを指定します。依存モジュール（java.base, java.logging）は自動的に含まれます。--launcherでアプリケーション起動スクリプトを生成し、--compressで圧縮レベルを指定します。結果のイメージはJREなしで配布可能で、サイズはフルJREの1/10以下になることもあります。",
  },
  {
    type: "code_writing",
    id: "26-cw-5",
    description:
      "複数の実装を持つサービスプロバイダパターンの完全な実装を書いてください。LogServiceインターフェースに対してConsoleLogServiceとFileLogServiceの2つの実装を提供し、ServiceLoaderで両方を検出・利用するプログラムを書いてください。各モジュールのmodule-info.javaとJavaコードを含めてください。",
    starterCode: `// すべてのモジュールのmodule-info.javaとJavaコードを書いてください
`,
    keywords: ["ServiceLoader", "provides", "with", "uses", "module", "stream"],
    sampleAnswer: `// === com.example.log.api モジュール ===
// com.example.log.api/module-info.java
// module com.example.log.api {
//     exports com.example.log.api;
// }

// com/example/log/api/LogService.java
// package com.example.log.api;
// public interface LogService {
//     void log(String message);
//     String getName();
// }

// === com.example.log.console モジュール ===
// com.example.log.console/module-info.java
// module com.example.log.console {
//     requires com.example.log.api;
//     provides com.example.log.api.LogService
//         with com.example.log.console.ConsoleLogService;
// }

// com/example/log/console/ConsoleLogService.java
// package com.example.log.console;
// import com.example.log.api.LogService;
// public class ConsoleLogService implements LogService {
//     public void log(String message) {
//         System.out.println("[CONSOLE] " + message);
//     }
//     public String getName() { return "Console Logger"; }
// }

// === com.example.log.file モジュール ===
// com.example.log.file/module-info.java
// module com.example.log.file {
//     requires com.example.log.api;
//     provides com.example.log.api.LogService
//         with com.example.log.file.FileLogService;
// }

// com/example/log/file/FileLogService.java
// package com.example.log.file;
// import com.example.log.api.LogService;
// public class FileLogService implements LogService {
//     public void log(String message) {
//         System.out.println("[FILE] " + message); // 簡略化
//     }
//     public String getName() { return "File Logger"; }
// }

// === com.example.app モジュール ===
// com.example.app/module-info.java
// module com.example.app {
//     requires com.example.log.api;
//     uses com.example.log.api.LogService;
// }

// com/example/app/Main.java
package com.example.app;

import com.example.log.api.LogService;
import java.util.ServiceLoader;
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        ServiceLoader<LogService> loader = ServiceLoader.load(LogService.class);

        // すべてのサービス実装を列挙
        System.out.println("利用可能なログサービス:");
        List<LogService> services = loader.stream()
            .map(ServiceLoader.Provider::get)
            .collect(Collectors.toList());

        for (LogService service : services) {
            System.out.println("  - " + service.getName());
            service.log("テストメッセージ");
        }

        System.out.println("合計 " + services.size() + " 個のログサービスが見つかりました");
    }
}`,
    explanation:
      "この例は4つのモジュールで構成される完全なサービスプロバイダパターンです。apiモジュールがインターフェースを定義し、2つのプロバイダモジュールが異なる実装を提供します。appモジュールはusesで利用を宣言し、ServiceLoader.load()で実行時に全実装を検出します。stream() APIを使うことで、Java Streamの操作（filter, map等）でプロバイダを柔軟に処理できます。プロバイダモジュールを追加・削除するだけで、アプリケーションコードを変更せずにロガーを切り替えられます。",
  },
];
