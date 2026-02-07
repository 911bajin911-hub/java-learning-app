import { Exercise } from "@/types/exercise";

export const chapter25Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "25-mc-1",
    question:
      "Javaの標準アノテーションについて正しい説明をすべて選びなさい。",
    options: [
      "@Overrideはスーパークラスのメソッドをオーバーライドしていることを示す",
      "@Deprecatedは将来のバージョンで削除される可能性があることを示す",
      "@SuppressWarningsはコンパイル時の警告を抑制する",
      "@FunctionalInterfaceは抽象メソッドが2つ以上あるインターフェースに付与できる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "@Overrideはオーバーライドをコンパイラに検証させます。オーバーライドになっていなければコンパイルエラーになります。@Deprecatedは非推奨であることを示し、使用すると警告が出ます。@SuppressWarningsは指定した種類の警告を抑制します。@FunctionalInterfaceは抽象メソッドが正確に1つのインターフェースに付与するものであり、2つ以上あるとコンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-2",
    question:
      "カスタムアノテーションの定義について正しいものをすべて選びなさい。\n```java\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\npublic @interface MyAnnotation {\n    String value() default \"\";\n    int priority() default 0;\n}\n```",
    options: [
      "このアノテーションは実行時にリフレクションで取得できる",
      "このアノテーションはメソッドにのみ付与できる",
      "@interface キーワードでアノテーション型を定義している",
      "value()とpriority()にはデフォルト値が設定されている",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "@Retention(RetentionPolicy.RUNTIME)により実行時にリフレクションでアクセスできます。@Target(ElementType.METHOD)によりメソッドにのみ付与可能です。@interfaceキーワードでアノテーション型を宣言します。default句でデフォルト値を指定しているため、使用時に省略できます。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-3",
    question:
      "リフレクションAPIについて正しい説明をすべて選びなさい。",
    options: [
      "Class.forName()で実行時にクラスをロードできる",
      "getDeclaredMethods()はそのクラスで宣言されたメソッド（privateを含む）を返す",
      "getMethods()はpublicメソッドのみを返す（継承されたものを含む）",
      "setAccessible(true)でprivateメンバーにもアクセスできる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "Class.forName(\"パッケージ名.クラス名\")でクラスを動的にロードできます。getDeclaredMethods()はそのクラスで宣言されたすべてのアクセスレベルのメソッドを返します。getMethods()はpublicメソッドのみ（継承したものも含む）を返します。setAccessible(true)でアクセス制御チェックを無効にし、privateメンバーにアクセスできます。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-4",
    question:
      "RetentionPolicyの値について正しい説明をすべて選びなさい。",
    options: [
      "SOURCE - ソースコードにのみ保持され、コンパイル後は破棄される",
      "CLASS - クラスファイルに保持されるが、実行時には利用できない",
      "RUNTIME - 実行時にリフレクションで利用できる",
      "CLASSがデフォルトのRetentionPolicyである",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "RetentionPolicy.SOURCEはコンパイル時にのみ使用されます（例: @Override）。RetentionPolicy.CLASSはクラスファイルに記録されますが、JVMには読み込まれません。RetentionPolicy.RUNTIMEは実行時にリフレクションで取得可能です。@Retentionを省略した場合のデフォルトはCLASSです。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-5",
    question:
      "次のコードの実行結果として正しいものはどれですか？\n```java\nclass Sample {\n    @Deprecated\n    public void oldMethod() { System.out.println(\"old\"); }\n    public void newMethod() { System.out.println(\"new\"); }\n}\n\nMethod[] methods = Sample.class.getDeclaredMethods();\nfor (Method m : methods) {\n    if (m.isAnnotationPresent(Deprecated.class)) {\n        System.out.println(m.getName() + \"は非推奨です\");\n    }\n}\n```",
    options: [
      "oldMethodは非推奨です",
      "newMethodは非推奨です",
      "何も出力されない",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "@DeprecatedのRetentionPolicyはRUNTIMEであるため、実行時にリフレクションで検出できます。getDeclaredMethods()で全メソッドを取得し、isAnnotationPresent(Deprecated.class)で@Deprecatedが付いているかを確認します。oldMethod()のみに@Deprecatedが付いているため、\"oldMethodは非推奨です\"が出力されます。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-1",
    description:
      "カスタムアノテーションを定義するコードを完成させてください。このアノテーションは実行時に利用可能で、クラスとメソッドに付与できるものとします。",
    code: `@______(RetentionPolicy.RUNTIME)
@______({ElementType.TYPE, ElementType.METHOD})
public @interface ______ {
    String author();
    String date();
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Retention"] },
      { id: "b2", acceptedAnswers: ["Target"] },
      { id: "b3", acceptedAnswers: ["Info", "MyAnnotation", "Annotation"], caseSensitive: false },
    ],
    explanation:
      "@Retentionでアノテーションの保持期間を指定します。RUNTIMEを指定するとリフレクションで利用可能になります。@Targetで適用対象を指定し、ElementType.TYPEはクラス/インターフェース、ElementType.METHODはメソッドを意味します。アノテーション名は任意ですが、@interfaceキーワードで宣言します。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-2",
    description:
      "リフレクションを使ってクラスのメソッド情報を取得するコードを完成させてください。",
    code: `Class<?> clazz = Class.______("com.example.MyClass");
Method[] methods = clazz.______();
for (Method m : methods) {
    System.out.println(m.______());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["forName"] },
      { id: "b2", acceptedAnswers: ["getDeclaredMethods", "getMethods"] },
      { id: "b3", acceptedAnswers: ["getName"] },
    ],
    explanation:
      "Class.forName()で完全修飾クラス名を指定してクラスを動的にロードします。getDeclaredMethods()はそのクラスで宣言されたすべてのメソッドを返し、getMethods()はpublicメソッド（継承含む）を返します。Method.getName()でメソッド名を取得できます。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-3",
    description:
      "リフレクションを使ってprivateフィールドの値を取得するコードを完成させてください。",
    code: `class Secret {
    private String password = "abc123";
}

Secret obj = new Secret();
Field field = Secret.class.______(\"password\");
field.______(true);
String value = (String) field.______(obj);
System.out.println(value); // abc123`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getDeclaredField"] },
      { id: "b2", acceptedAnswers: ["setAccessible"] },
      { id: "b3", acceptedAnswers: ["get"] },
    ],
    explanation:
      "getDeclaredField(\"フィールド名\")で指定された名前のフィールド（privateを含む）を取得します。privateフィールドにアクセスするにはsetAccessible(true)でアクセス制御を無効にする必要があります。field.get(オブジェクト)で指定オブジェクトのそのフィールドの値を取得できます。",
  },
  {
    type: "code_writing",
    id: "25-cw-1",
    description:
      "カスタムアノテーション@TestInfoを定義し、それをメソッドに付与して、リフレクションでアノテーション情報を読み取るプログラムを書いてください。@TestInfoにはString description()とint priority() default 0の2つの要素を含めてください。",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;

// ここにアノテーション定義とクラスを書いてください
`,
    keywords: ["@interface", "Retention", "RUNTIME", "getAnnotation", "getDeclaredMethods"],
    sampleAnswer: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface TestInfo {
    String description();
    int priority() default 0;
}

class MyTests {
    @TestInfo(description = "ログイン機能のテスト", priority = 1)
    public void testLogin() {}

    @TestInfo(description = "検索機能のテスト")
    public void testSearch() {}
}

public class AnnotationReader {
    public static void main(String[] args) {
        for (Method m : MyTests.class.getDeclaredMethods()) {
            TestInfo info = m.getAnnotation(TestInfo.class);
            if (info != null) {
                System.out.println("メソッド: " + m.getName());
                System.out.println("説明: " + info.description());
                System.out.println("優先度: " + info.priority());
                System.out.println("---");
            }
        }
    }
}`,
    explanation:
      "カスタムアノテーションは@interfaceで定義し、@Retention(RetentionPolicy.RUNTIME)で実行時に利用可能にします。アノテーションの要素はメソッドのように宣言し、defaultで初期値を設定できます。リフレクションではgetDeclaredMethods()でメソッドを取得し、getAnnotation(アノテーションクラス)で付与されたアノテーションのインスタンスを取得できます。",
  },
  {
    type: "code_writing",
    id: "25-cw-2",
    description:
      "リフレクションを使って、あるクラスのすべてのフィールド名とその型を一覧表示するユーティリティメソッドを書いてください。privateフィールドも含めて表示すること。",
    starterCode: `import java.lang.reflect.*;

class Person {
    private String name;
    private int age;
    public String email;
}

public class FieldInspector {
    public static void inspectFields(Class<?> clazz) {
        // ここにコードを書いてください

    }

    public static void main(String[] args) {
        inspectFields(Person.class);
    }
}`,
    expectedOutput: "name: String\nage: int\nemail: String",
    keywords: ["getDeclaredFields", "getName", "getType", "getSimpleName"],
    sampleAnswer: `import java.lang.reflect.*;

class Person {
    private String name;
    private int age;
    public String email;
}

public class FieldInspector {
    public static void inspectFields(Class<?> clazz) {
        Field[] fields = clazz.getDeclaredFields();
        for (Field field : fields) {
            String fieldName = field.getName();
            String typeName = field.getType().getSimpleName();
            System.out.println(fieldName + ": " + typeName);
        }
    }

    public static void main(String[] args) {
        inspectFields(Person.class);
    }
}`,
    explanation:
      "getDeclaredFields()はそのクラスで宣言されたすべてのフィールド（private含む）を返します（getFields()はpublicのみ）。Field.getName()でフィールド名、Field.getType()でフィールドの型のClassオブジェクトを取得し、getSimpleName()でパッケージ名なしの型名を取得できます。リフレクションを使うことで、実行時にクラスの構造を動的に解析できます。",
  },
  // ===== 以下、追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "25-mc-6",
    question:
      "ElementType（アノテーションの適用対象）について正しいものをすべて選びなさい。",
    options: [
      "TYPE - クラス、インターフェース、列挙型、アノテーション型に適用可能",
      "FIELD - フィールド（定数を含む）に適用可能",
      "LOCAL_VARIABLE - ローカル変数に適用可能だが、実行時にはリフレクションで取得できない",
      "TYPE_USE - Java 8以降で追加され、型が使用されるあらゆる場所に適用可能",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "ElementTypeはアノテーションを付与できる場所を指定します。TYPEはクラスレベル、FIELDはフィールド（enum定数含む）、PARAMETERはメソッド引数です。LOCAL_VARIABLEはローカル変数に適用できますが、RetentionPolicyがRUNTIMEでもリフレクションでは取得できません（ローカル変数はバイトコードに保持されないため）。TYPE_USEはJava 8で追加され、ジェネリクスの型引数やキャストなど型の使用箇所に付与できます。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-7",
    question:
      "リフレクションでコンストラクタを操作する方法について正しいものをすべて選びなさい。",
    options: [
      "Class.getConstructor(Class<?>...)でpublicコンストラクタを取得できる",
      "Class.getDeclaredConstructor(Class<?>...)はアクセスレベルに関わらず取得できる",
      "Constructor.newInstance(Object...)でインスタンスを生成できる",
      "引数なしコンストラクタはClass.newInstance()でも呼び出せるが非推奨である",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "getConstructor()はpublicコンストラクタのみ、getDeclaredConstructor()はすべてのアクセスレベルのコンストラクタを取得します。Constructor.newInstance()で引数を渡してインスタンスを生成します。Class.newInstance()は引数なしコンストラクタを呼ぶ便利メソッドでしたが、例外処理の問題からJava 9で非推奨になり、Constructor.newInstance()の使用が推奨されています。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-8",
    question:
      "@Repeatableアノテーションについて正しいものをすべて選びなさい。",
    options: [
      "同じアノテーションを同じ要素に複数回付与できるようにする",
      "コンテナアノテーションの定義が必要である",
      "@Repeatable(コンテナアノテーション.class)で指定する",
      "Java 8で導入された機能である",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "@RepeatableはJava 8で導入され、同じアノテーションを同じ要素に複数回付与することを可能にします。使用するには、まずコンテナアノテーション（元アノテーションの配列を返すvalue()メソッドを持つ）を定義し、元のアノテーションに@Repeatable(コンテナアノテーション.class)を付与します。getAnnotationsByType()でリピートされたアノテーションを配列として取得できます。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-9",
    question:
      "次のコードについて正しいものはどれですか？\n```java\nMethod method = MyClass.class.getDeclaredMethod(\"myMethod\", String.class, int.class);\nmethod.setAccessible(true);\nObject result = method.invoke(new MyClass(), \"テスト\", 42);\n```",
    options: [
      "privateメソッドmyMethod(String, int)をリフレクションで呼び出している",
      "invoke()の第1引数はメソッドを呼び出す対象インスタンスである",
      "staticメソッドの場合、invoke()の第1引数にnullを渡す",
      "invoke()の戻り値はObject型であり、適切な型にキャストが必要である",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "getDeclaredMethod(\"メソッド名\", パラメータ型...)でメソッドオブジェクトを取得します。setAccessible(true)でprivateメソッドにもアクセス可能にします。invoke(オブジェクト, 引数...)でメソッドを呼び出します。インスタンスメソッドの場合は対象オブジェクトを渡し、staticメソッドの場合はnullを渡します。戻り値はObject型なので、必要に応じてキャストします。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-10",
    question:
      "アノテーションの要素として使用できる型をすべて選びなさい。",
    options: [
      "プリミティブ型（int, double, boolean等）",
      "String",
      "enum型およびClass<?>型",
      "任意のインターフェース型やクラス型",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "アノテーションの要素に使用できる型は制限されています。使用可能なのは、プリミティブ型、String、Class<?>、enum型、他のアノテーション型、そしてこれらの1次元配列です。一般のクラス型やインターフェース型は使用できません。例えばList<String>やMap型の要素は定義できず、コンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-11",
    question:
      "@Inheritedメタアノテーションについて正しいものをすべて選びなさい。",
    options: [
      "@Inheritedを付けたアノテーションはサブクラスに自動的に継承される",
      "@Inheritedはクラスに適用するアノテーションでのみ効果がある",
      "メソッドやフィールドのアノテーションは@Inheritedがあっても継承されない",
      "@Inheritedがない場合、アノテーションはサブクラスに継承されない",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "@Inheritedメタアノテーションは、アノテーション定義に付与すると、そのアノテーションがクラスに適用された場合にサブクラスに自動継承されます。ただしメソッドやフィールドに付与したアノテーションには効果がなく、クラスレベルの場合のみ機能します。getAnnotation()でサブクラスから親クラスの@Inherited付きアノテーションを取得できます。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-12",
    question:
      "Proxyクラス（動的プロキシ）について正しいものをすべて選びなさい。",
    options: [
      "java.lang.reflect.Proxyで実行時にインターフェースの実装を動的に生成できる",
      "InvocationHandlerインターフェースのinvoke()メソッドでメソッド呼び出しをインターセプトする",
      "動的プロキシはクラスのプロキシも生成できる",
      "AOPフレームワークの基盤技術として使用される",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "Proxy.newProxyInstance()はインターフェースの実装クラスを実行時に動的に生成します。InvocationHandlerのinvoke(Object proxy, Method method, Object[] args)でメソッド呼び出しをインターセプトし、ログ出力やアクセス制御等の横断的関心事を実装できます。ただし、Java標準の動的プロキシはインターフェースのみを対象とし、クラスのプロキシは生成できません（クラスのプロキシにはCGLIBなどが必要）。",
  },
  {
    type: "multiple_choice",
    id: "25-mc-13",
    question:
      "次のコードの問題点はどれですか？\n```java\n@Retention(RetentionPolicy.SOURCE)\n@Target(ElementType.METHOD)\n@interface Log {\n    String value();\n}\n\nclass Service {\n    @Log(\"実行\")\n    public void execute() {}\n}\n\n// リフレクションでアノテーションを取得\nMethod m = Service.class.getMethod(\"execute\");\nLog log = m.getAnnotation(Log.class);\nSystem.out.println(log.value());\n```",
    options: [
      "RetentionPolicy.SOURCEのため、実行時にアノテーションが取得できずNullPointerExceptionが発生する",
      "コンパイルエラーが発生する",
      "@TargetがMETHODなのでクラスに使えない",
      "問題はない。正常に動作する",
    ],
    correctIndexes: [0],
    explanation:
      "RetentionPolicy.SOURCEのアノテーションはコンパイル後に破棄されるため、実行時にリフレクションで取得できません。getAnnotation()はnullを返し、その後のlog.value()でNullPointerExceptionが発生します。リフレクションで取得するにはRetentionPolicy.RUNTIMEが必要です。SOURCEは@Overrideのようなコンパイル時チェック用アノテーションに使います。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-4",
    description:
      "リフレクションを使ってprivateメソッドを呼び出すコードを完成させてください。",
    code: `class Calculator {
    private int multiply(int a, int b) {
        return a * b;
    }
}

Calculator calc = new Calculator();
Method method = Calculator.class.______(
    "multiply", int.class, int.class);
method.______(true);
int result = (int) method.______(calc, 3, 7);
System.out.println(result); // 21`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getDeclaredMethod"] },
      { id: "b2", acceptedAnswers: ["setAccessible"] },
      { id: "b3", acceptedAnswers: ["invoke"] },
    ],
    explanation:
      "getDeclaredMethod(\"メソッド名\", パラメータ型...)でprivateメソッドを含むすべてのメソッドを取得できます。setAccessible(true)でアクセスチェックを無効化し、invoke(対象オブジェクト, 引数...)でメソッドを実行します。getMethod()はpublicメソッドのみ取得するため、privateメソッドにはgetDeclaredMethod()を使う必要があります。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-5",
    description:
      "@Repeatableアノテーションを定義するコードを完成させてください。",
    code: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Roles {
    Role[] ______();  // コンテナ要素
}

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@______(Roles.class)
@interface Role {
    String ______();
}

@Role("admin")
@Role("user")
class AdminUser {}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["value"] },
      { id: "b2", acceptedAnswers: ["Repeatable"] },
      { id: "b3", acceptedAnswers: ["value"] },
    ],
    explanation:
      "@Repeatableアノテーションを定義するには、まずコンテナアノテーション（Roles）を定義します。コンテナアノテーションにはvalue()メソッドが必要で、繰り返すアノテーションの配列（Role[]）を返します。元のアノテーション（Role）に@Repeatable(Roles.class)を付与します。これにより@Roleを同じクラスに複数回付与でき、getAnnotationsByType(Role.class)で取得できます。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-6",
    description:
      "動的プロキシを使ってインターフェースのメソッド呼び出しをインターセプトするコードを完成させてください。",
    code: `interface Greeting {
    String hello(String name);
}

Greeting proxy = (Greeting) Proxy.______(
    Greeting.class.getClassLoader(),
    new Class<?>[]{ Greeting.class },
    (proxyObj, method, args) -> {
        System.out.println("メソッド呼び出し: " + method.______());
        return "こんにちは、" + args[0] + "さん！";
    }
);

System.out.println(proxy.hello("太郎"));`,
    blanks: [
      { id: "b1", acceptedAnswers: ["newProxyInstance"] },
      { id: "b2", acceptedAnswers: ["getName"] },
    ],
    explanation:
      "Proxy.newProxyInstance()は3つの引数を取ります。第1引数はクラスローダー、第2引数は実装するインターフェースの配列、第3引数はInvocationHandlerです。InvocationHandlerのinvoke()はラムダ式で実装でき、プロキシオブジェクト、呼び出されたMethodオブジェクト、引数配列を受け取ります。ここではメソッド名のログ出力後にカスタム応答を返しています。",
  },
  {
    type: "fill_in_blank",
    id: "25-fb-7",
    description:
      "リフレクションを使ってクラスのアクセス修飾子を調べるコードを完成させてください。",
    code: `Class<?> clazz = String.class;
int modifiers = clazz.______();

System.out.println("public: " + Modifier.______(modifiers));
System.out.println("final: " + Modifier.______(modifiers));
System.out.println("abstract: " + Modifier.______(modifiers));`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getModifiers"] },
      { id: "b2", acceptedAnswers: ["isPublic"] },
      { id: "b3", acceptedAnswers: ["isFinal"] },
      { id: "b4", acceptedAnswers: ["isAbstract"] },
    ],
    explanation:
      "Class、Method、Field等のgetModifiers()はアクセス修飾子をint型のビットフィールドとして返します。java.lang.reflect.Modifierクラスのstaticメソッド（isPublic()、isFinal()、isAbstract()、isStatic()等）でビットフィールドを検査します。String.classの場合、public finalクラスなのでisPublic()とisFinal()がtrueを返します。",
  },
  {
    type: "code_writing",
    id: "25-cw-3",
    description:
      "アノテーションプロセッサ的な処理として、@Validateアノテーションが付いたフィールドの値がnullまたは空文字でないかを検証するバリデーターを、リフレクションを使って実装してください。@ValidateはString型フィールドに付与でき、message()要素でエラーメッセージを指定します。",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;

// ここにコードを書いてください
`,
    keywords: ["@interface", "Retention", "RUNTIME", "getDeclaredFields", "getAnnotation", "setAccessible"],
    sampleAnswer: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface Validate {
    String message() default "値が未設定です";
}

class UserForm {
    @Validate(message = "名前は必須です")
    private String name;

    @Validate(message = "メールアドレスは必須です")
    private String email;

    private String nickname; // バリデーションなし

    public UserForm(String name, String email, String nickname) {
        this.name = name;
        this.email = email;
        this.nickname = nickname;
    }
}

public class Validator {
    public static void validate(Object obj) throws Exception {
        Class<?> clazz = obj.getClass();
        for (Field field : clazz.getDeclaredFields()) {
            Validate annotation = field.getAnnotation(Validate.class);
            if (annotation != null) {
                field.setAccessible(true);
                Object value = field.get(obj);
                if (value == null || (value instanceof String && ((String) value).isEmpty())) {
                    System.out.println("検証エラー [" + field.getName() + "]: " + annotation.message());
                }
            }
        }
    }

    public static void main(String[] args) throws Exception {
        UserForm form1 = new UserForm("太郎", "", null);
        validate(form1);
    }
}`,
    explanation:
      "このバリデーターはリフレクションの実践的な応用例です。getDeclaredFields()でフィールドを取得し、getAnnotation(Validate.class)で@Validateの有無を確認します。setAccessible(true)でprivateフィールドにアクセスし、field.get(obj)で値を取得して検証します。この仕組みはSpring FrameworkのBean Validationや、JPA等のフレームワークの基盤技術として広く使われています。",
  },
  {
    type: "code_writing",
    id: "25-cw-4",
    description:
      "リフレクションを使って、指定されたクラスの完全なクラス情報（クラス名、スーパークラス、実装インターフェース、コンストラクタ、メソッド一覧）を出力するクラスインスペクターを実装してください。",
    starterCode: `import java.lang.reflect.*;
import java.util.*;

public class ClassInspector {
    public static void inspect(Class<?> clazz) {
        // ここにコードを書いてください

    }

    public static void main(String[] args) {
        inspect(ArrayList.class);
    }
}`,
    keywords: ["getSuperclass", "getInterfaces", "getDeclaredConstructors", "getDeclaredMethods", "getModifiers"],
    sampleAnswer: `import java.lang.reflect.*;
import java.util.*;

public class ClassInspector {
    public static void inspect(Class<?> clazz) {
        // クラス名と修飾子
        System.out.println("=== クラス情報 ===");
        System.out.println("クラス名: " + clazz.getName());
        System.out.println("修飾子: " + Modifier.toString(clazz.getModifiers()));

        // スーパークラス
        Class<?> superClass = clazz.getSuperclass();
        if (superClass != null) {
            System.out.println("スーパークラス: " + superClass.getSimpleName());
        }

        // 実装インターフェース
        System.out.println("\\n=== 実装インターフェース ===");
        for (Class<?> iface : clazz.getInterfaces()) {
            System.out.println("  " + iface.getSimpleName());
        }

        // コンストラクタ
        System.out.println("\\n=== コンストラクタ ===");
        for (Constructor<?> c : clazz.getDeclaredConstructors()) {
            System.out.println("  " + Modifier.toString(c.getModifiers())
                + " " + clazz.getSimpleName()
                + "(" + formatParams(c.getParameterTypes()) + ")");
        }

        // メソッド（宣言されたもののみ、最初の10個）
        System.out.println("\\n=== メソッド（一部） ===");
        Method[] methods = clazz.getDeclaredMethods();
        for (int i = 0; i < Math.min(10, methods.length); i++) {
            Method m = methods[i];
            System.out.println("  " + Modifier.toString(m.getModifiers())
                + " " + m.getReturnType().getSimpleName()
                + " " + m.getName()
                + "(" + formatParams(m.getParameterTypes()) + ")");
        }
    }

    private static String formatParams(Class<?>[] params) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < params.length; i++) {
            if (i > 0) sb.append(", ");
            sb.append(params[i].getSimpleName());
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        inspect(ArrayList.class);
    }
}`,
    explanation:
      "このクラスインスペクターはリフレクションAPIの包括的な使用例です。getSuperclass()でスーパークラス、getInterfaces()で直接実装するインターフェース、getDeclaredConstructors()でコンストラクタ、getDeclaredMethods()でメソッドを取得します。Modifier.toString()はint型の修飾子をpublic static final等の文字列に変換します。getParameterTypes()でメソッド/コンストラクタの引数の型を取得できます。",
  },
  {
    type: "code_writing",
    id: "25-cw-5",
    description:
      "@Mappingアノテーションを使った簡易的なHTTPルーターを実装してください。@Mappingはメソッドに付与し、path()でURLパスを、method()でHTTPメソッド（GET/POST）を指定します。リフレクションでアノテーションを読み取り、パスに対応するメソッドを自動的に呼び出すルーターを作成してください。",
    starterCode: `import java.lang.annotation.*;
import java.lang.reflect.*;

// ここにコードを書いてください
`,
    keywords: ["@interface", "Retention", "RUNTIME", "getDeclaredMethods", "invoke", "getAnnotation"],
    sampleAnswer: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Mapping {
    String path();
    String method() default "GET";
}

class Controller {
    @Mapping(path = "/users", method = "GET")
    public void getUsers() {
        System.out.println("ユーザー一覧を取得");
    }

    @Mapping(path = "/users", method = "POST")
    public void createUser() {
        System.out.println("ユーザーを作成");
    }

    @Mapping(path = "/products", method = "GET")
    public void getProducts() {
        System.out.println("商品一覧を取得");
    }
}

public class SimpleRouter {
    public static void route(Object controller, String path, String httpMethod) throws Exception {
        Class<?> clazz = controller.getClass();
        for (Method m : clazz.getDeclaredMethods()) {
            Mapping mapping = m.getAnnotation(Mapping.class);
            if (mapping != null
                && mapping.path().equals(path)
                && mapping.method().equalsIgnoreCase(httpMethod)) {
                m.invoke(controller);
                return;
            }
        }
        System.out.println("404 Not Found: " + httpMethod + " " + path);
    }

    public static void main(String[] args) throws Exception {
        Controller ctrl = new Controller();
        route(ctrl, "/users", "GET");
        route(ctrl, "/users", "POST");
        route(ctrl, "/products", "GET");
        route(ctrl, "/unknown", "GET");
    }
}`,
    explanation:
      "このコードはSpring MVCの@RequestMappingの簡易版です。@MappingアノテーションでパスとHTTPメソッドを宣言し、route()メソッドがリフレクションでコントローラクラスのメソッドを検索し、パスとHTTPメソッドが一致するものをinvoke()で呼び出します。一致するマッピングがない場合は404を表示します。実際のフレームワークではさらにパスパラメータの解析、引数のバインディング、レスポンスの変換等が行われます。",
  },
];
