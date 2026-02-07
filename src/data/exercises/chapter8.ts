import { Exercise } from "@/types/exercise";

export const chapter8Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "8-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Dog {\n    String name;\n    int age;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog();\n        System.out.println(d.name + \" \" + d.age);\n    }\n}\n```",
    options: ["null 0", "コンパイルエラー", "NullPointerException", "\" \" 0"],
    correctIndexes: [0],
    explanation:
      "クラスのインスタンスフィールドはデフォルト値で初期化されます。String型（参照型）のデフォルトは `null`、int型のデフォルトは `0` です。`null + \" \" + 0` は文字列連結により \"null 0\" になります。ローカル変数は自動初期化されないので注意が必要です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-2",
    question:
      "コンストラクタについて正しい記述はどれですか？（すべて選択）",
    options: [
      "コンストラクタ名はクラス名と同じでなければならない",
      "コンストラクタに戻り値の型は指定しない",
      "引数なしのデフォルトコンストラクタは常に自動生成される",
      "コンストラクタはオーバーロードできる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "コンストラクタはクラス名と同名で、戻り値の型を指定しません（voidも付けない）。オーバーロード（引数が異なる複数のコンストラクタ定義）も可能です。デフォルトコンストラクタは**コンストラクタを1つも定義しない場合のみ**自動生成されます。1つでも定義すると自動生成されません。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-3",
    question:
      "次のコードはコンパイルできますか？\n```java\npublic class Person {\n    private String name;\n    public Person(String name) {\n        this.name = name;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Person p = new Person();\n    }\n}\n```",
    options: [
      "コンパイルでき、正常に動作する",
      "コンパイルエラーが発生する",
      "実行時エラーが発生する",
      "nameがnullで初期化される",
    ],
    correctIndexes: [1],
    explanation:
      "`Person(String name)` コンストラクタを明示的に定義したため、デフォルトコンストラクタ（引数なし）は自動生成されません。`new Person()` は引数なしコンストラクタを呼び出そうとしますが、存在しないためコンパイルエラーです。引数なしでも生成したい場合は、明示的に `public Person() {}` を追加する必要があります。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-4",
    question:
      "アクセス修飾子の制限が緩い順に正しく並べたものはどれですか？",
    options: [
      "public > protected > デフォルト（パッケージプライベート） > private",
      "public > デフォルト > protected > private",
      "public > private > protected > デフォルト",
      "protected > public > デフォルト > private",
    ],
    correctIndexes: [0],
    explanation:
      "アクセス修飾子の範囲は以下の通りです：\n- `public`: どこからでもアクセス可能\n- `protected`: 同じパッケージ + サブクラス\n- デフォルト（修飾子なし）: 同じパッケージのみ\n- `private`: 同じクラス内のみ\nOracle認定試験ではこの順番と各修飾子のアクセス範囲が問われます。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-5",
    question:
      "カプセル化の原則として最も適切な実装はどれですか？",
    options: [
      "すべてのフィールドをpublicにする",
      "フィールドをprivateにし、getter/setterメソッドで制御する",
      "フィールドをprotectedにし、直接アクセスする",
      "フィールドにアクセス修飾子を付けない",
    ],
    correctIndexes: [1],
    explanation:
      "カプセル化とは、フィールドを `private` にして直接アクセスを防ぎ、`public` な getter/setter メソッドを通じてアクセスを制御するデザインパターンです。これにより、不正な値の設定を防ぎ（バリデーション）、内部実装を隠蔽できます。JavaBeans規約でもこのパターンが推奨されています。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    int x = 10;\n    static int y = 20;\n\n    public static void main(String[] args) {\n        System.out.println(y);\n        Test t = new Test();\n        System.out.println(t.x);\n    }\n}\n```",
    options: ["20\\n10", "コンパイルエラー", "0\\n10", "20\\n0"],
    correctIndexes: [0],
    explanation:
      "staticフィールド `y` はクラスに属するため、インスタンスなしで直接アクセスできます。インスタンスフィールド `x` はオブジェクトに属するため、`new Test()` でインスタンスを生成してからアクセスする必要があります。staticメソッド（main）内からインスタンスフィールドに直接アクセスするとコンパイルエラーですが、インスタンス経由なら可能です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-7",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    private int value;\n\n    public Test(int value) {\n        this.value = value;\n    }\n\n    public Test() {\n        this(42);\n    }\n\n    public static void main(String[] args) {\n        Test t = new Test();\n        System.out.println(t.value);\n    }\n}\n```",
    options: ["0", "42", "コンパイルエラー", "NullPointerException"],
    correctIndexes: [1],
    explanation:
      "引数なしコンストラクタ `Test()` 内で `this(42)` を呼び出すことで、引数ありコンストラクタ `Test(int value)` が呼ばれます。その結果、`this.value = 42` が実行されます。`this()` によるコンストラクタチェーンはコードの重複を避ける有効な手法です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-8",
    question:
      "次のコードについて正しい記述はどれですか？\n```java\npublic class Circle {\n    final double PI = 3.14159;\n    double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n\n    void setPI(double newPI) {\n        PI = newPI;\n    }\n}\n```",
    options: [
      "正常にコンパイル・実行できる",
      "setPI メソッドでコンパイルエラーが発生する",
      "コンストラクタでコンパイルエラーが発生する",
      "実行時エラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "`final` フィールドは初期化後に値を変更できません。`PI` はフィールド宣言時に初期化されているため、`setPI` メソッドで再代入しようとするとコンパイルエラーになります。`final` フィールドは宣言時またはコンストラクタ内でのみ初期化可能です。定数にはよく `static final` を使います。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-9",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    int x;\n\n    Test() {\n        this(5);\n        System.out.print(\"A\");\n    }\n\n    Test(int x) {\n        this.x = x;\n        System.out.print(\"B\");\n    }\n\n    public static void main(String[] args) {\n        Test t = new Test();\n        System.out.print(t.x);\n    }\n}\n```",
    options: ["BA5", "AB5", "B5A", "5BA"],
    correctIndexes: [0],
    explanation:
      "`new Test()` で引数なしコンストラクタが呼ばれ、最初に `this(5)` で引数ありコンストラクタが呼ばれます。引数ありコンストラクタで `x=5` を設定し \"B\" を出力。その後、引数なしコンストラクタに戻って \"A\" を出力。最後に `t.x` の値 `5` が出力されます。コンストラクタチェーンの実行順序を理解することが重要です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-10",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    static int count = 0;\n\n    Test() {\n        count++;\n    }\n\n    public static void main(String[] args) {\n        Test a = new Test();\n        Test b = new Test();\n        Test c = a;\n        System.out.println(Test.count);\n    }\n}\n```",
    options: ["1", "2", "3", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "`new Test()` が呼ばれるたびにコンストラクタで `count` がインクリメントされます。`Test a = new Test()` で count=1、`Test b = new Test()` で count=2 になります。`Test c = a` は既存の参照を代入するだけで、`new` は呼ばれないためコンストラクタは実行されません。よって count=2 です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-11",
    question:
      "次のうち、正しいコンストラクタ定義はどれですか？\n```java\npublic class Sample {\n    // 選択肢のコンストラクタがここに入る\n}\n```",
    options: [
      "public void Sample() { }",
      "public Sample() { return; }",
      "private static Sample() { }",
      "Sample(int x) { return x; }",
    ],
    correctIndexes: [1],
    explanation:
      "選択肢1は `void` が付いているため、コンストラクタではなく通常のメソッドです。選択肢2は正しいコンストラクタです。`return;`（値なし）はコンストラクタ内で使用可能で、早期リターンに使えます。選択肢3は `static` 修飾子がコンストラクタに使えないためエラーです。選択肢4は `return x;` と値を返しているためエラーです。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-12",
    question:
      "次のコードにおいて、protectedフィールドにアクセスできるのはどれですか？（すべて選択）\n```java\npackage com.example;\npublic class Parent {\n    protected int value = 10;\n}\n```",
    options: [
      "同じパッケージ com.example 内の別クラス",
      "異なるパッケージにある Parent のサブクラス",
      "異なるパッケージにある関係のないクラス",
      "Parent クラス自身",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "`protected` は同じパッケージ内のすべてのクラスと、異なるパッケージにあるサブクラスからアクセス可能です。異なるパッケージの非サブクラスからはアクセスできません。これは `デフォルト（パッケージプライベート）` よりも範囲が広い修飾子です。",
  },
  {
    type: "multiple_choice",
    id: "8-mc-13",
    question:
      "次のコードの出力結果は何ですか？\n```java\npublic class Test {\n    String name;\n    int score;\n\n    Test(String name, int score) {\n        this.name = name;\n        this.score = score;\n    }\n\n    Test(String name) {\n        this(name, 0);\n    }\n\n    Test() {\n        this(\"Unknown\");\n    }\n\n    public static void main(String[] args) {\n        Test t = new Test();\n        System.out.println(t.name + \" \" + t.score);\n    }\n}\n```",
    options: ["null 0", "Unknown 0", "コンパイルエラー", "Unknown null"],
    correctIndexes: [1],
    explanation:
      "コンストラクタチェーンが3段階で呼ばれます。`new Test()` → `this(\"Unknown\")` → `this(\"Unknown\", 0)` の順に実行されます。最終的に `name = \"Unknown\"`, `score = 0` が設定されます。テレスコーピングコンストラクタパターンと呼ばれるこの手法は、デフォルト値を提供する場合に有効です。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-1",
    description:
      "thisキーワードを使って、コンストラクタ内でフィールドに引数の値を代入するコードを完成させてください。",
    code: `public class Student {
    private String name;
    private int age;

    public Student(String name, int age) {
        ____.name = name;
        ____.age = age;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["this"] },
      { id: "b2", acceptedAnswers: ["this"] },
    ],
    explanation:
      "`this` キーワードは現在のインスタンス自身を参照します。コンストラクタの仮引数名とフィールド名が同じ場合、`this.name` はフィールドを、`name` は仮引数を指します。`this` を付けないと、両方とも仮引数を参照してしまい、フィールドに値が代入されません。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-2",
    description:
      "getter/setterメソッドを完成させてください。setterではageが0未満の場合に0を設定するバリデーションを行います。",
    code: `public class Person {
    private int age;

    public int ____() {
        return age;
    }

    public void ____(int age) {
        if (age < 0) {
            this.age = 0;
        } else {
            this.age = age;
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getAge"] },
      { id: "b2", acceptedAnswers: ["setAge"] },
    ],
    explanation:
      "JavaBeans規約では、getterは `get + フィールド名（先頭大文字）` で戻り値あり・引数なし、setterは `set + フィールド名（先頭大文字）` で戻り値なし（void）・引数ありの形式です。boolean型のgetterは `is + フィールド名` も可能です。setterでバリデーションを行うことがカプセル化の利点です。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-3",
    description:
      "コンストラクタからthis()を使って別のコンストラクタを呼び出すコードを完成させてください。",
    code: `public class Book {
    private String title;
    private int price;

    public Book(String title, int price) {
        this.title = title;
        this.price = price;
    }

    public Book(String title) {
        ____(title, 0);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["this"] },
    ],
    explanation:
      "`this(引数)` を使うと同じクラスの別のコンストラクタを呼び出せます（コンストラクタチェーン）。`this()` はコンストラクタの**最初の行**に書かなければなりません。これにより、初期化ロジックの重複を避けることができます。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-4",
    description:
      "インスタンスの生成とメソッド呼び出しを完成させてください。",
    code: `public class Rectangle {
    private int width;
    private int height;

    public Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    public int getArea() {
        return width * height;
    }
}

// 別クラスのmainメソッド内
Rectangle rect = ____ Rectangle(5, 3);
System.out.println(rect.____());`,
    blanks: [
      { id: "b1", acceptedAnswers: ["new"] },
      { id: "b2", acceptedAnswers: ["getArea"] },
    ],
    explanation:
      "オブジェクトの生成には `new` キーワードを使います。`new Rectangle(5, 3)` でコンストラクタが呼ばれ、width=5, height=3 のインスタンスが生成されます。生成されたインスタンスのメソッドは `参照変数.メソッド名()` で呼び出します。`rect.getArea()` は 5*3=15 を返します。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-5",
    description:
      "staticフィールドとstaticメソッドを使ったクラスを完成させてください。",
    code: `public class Config {
    ____ ____ String APP_NAME = "MyApp";
    private int version;

    public Config(int version) {
        this.version = version;
    }

    public ____ String getAppName() {
        return APP_NAME;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["private"] },
      { id: "b2", acceptedAnswers: ["static"] },
      { id: "b3", acceptedAnswers: ["static"] },
    ],
    explanation:
      "`static` フィールドはクラスに属し、すべてのインスタンスで共有されます。`private static String APP_NAME` は外部から直接アクセスできないstaticフィールドです。`static` メソッドからはstaticメンバーにのみ直接アクセスでき、`this` は使えません。定数の場合は `private static final` にするのがベストプラクティスです。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-6",
    description:
      "boolean型フィールドのgetter（is接頭辞）とフィールドのカプセル化を完成させてください。",
    code: `public class Task {
    private String title;
    private boolean completed;

    public Task(String title) {
        this.title = title;
        this.completed = false;
    }

    public boolean ____() {
        return completed;
    }

    public void complete() {
        this.____ = true;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["isCompleted"] },
      { id: "b2", acceptedAnswers: ["completed"] },
    ],
    explanation:
      "JavaBeans規約では、boolean型のgetterには `is` 接頭辞を使用できます（`isCompleted()`）。`get` 接頭辞（`getCompleted()`）も有効ですが、`is` の方が自然な英語表現です。`this.completed` は現在のインスタンスのフィールドを明示的に参照します。",
  },
  {
    type: "fill_in_blank",
    id: "8-fb-7",
    description:
      "toString()メソッドをオーバーライドして、オブジェクトの文字列表現をカスタマイズするコードを完成させてください。",
    code: `public class Product {
    private String name;
    private int price;

    public Product(String name, int price) {
        this.name = name;
        this.price = price;
    }

    @____
    public String ____() {
        return name + " (" + price + "円)";
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Override"] },
      { id: "b2", acceptedAnswers: ["toString"] },
    ],
    explanation:
      "`toString()` は `Object` クラスで定義されたメソッドで、すべてのクラスが継承しています。オーバーライドしないと `クラス名@ハッシュコード` のような文字列が返されます。`@Override` アノテーションを付けることで、コンパイラがオーバーライドの正当性を確認し、タイプミスを防げます。`System.out.println(obj)` では自動的に `toString()` が呼ばれます。",
  },
  {
    type: "code_writing",
    id: "8-cw-1",
    description:
      "以下の仕様を持つBankAccountクラスを作成してください。\n1. private フィールド: ownerName（String型）、balance（int型）\n2. コンストラクタ: ownerNameとbalanceを受け取る（balanceが負の場合は0にする）\n3. deposit(int amount) メソッド: amountが正の場合のみ残高に加算\n4. withdraw(int amount) メソッド: amountが正かつ残高以下の場合のみ減算、成功時true/失敗時false\n5. getBalance() メソッド: 残高を返す\n6. toString() メソッド: \"[ownerName] balance: [balance]\" の形式で文字列を返す",
    starterCode: `public class BankAccount {
    // ここにコードを書いてください

}`,
    keywords: ["private", "public", "this", "return", "boolean"],
    sampleAnswer: `public class BankAccount {
    private String ownerName;
    private int balance;

    public BankAccount(String ownerName, int balance) {
        this.ownerName = ownerName;
        this.balance = balance < 0 ? 0 : balance;
    }

    public void deposit(int amount) {
        if (amount > 0) {
            this.balance += amount;
        }
    }

    public boolean withdraw(int amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            return true;
        }
        return false;
    }

    public int getBalance() {
        return this.balance;
    }

    public String toString() {
        return ownerName + " balance: " + balance;
    }
}`,
    explanation:
      "このクラスはカプセル化の原則に従っています。フィールドは `private` で外部から直接アクセスできず、メソッドを通じてのみ操作できます。deposit/withdrawメソッドでは入力値のバリデーションを行い、不正な操作を防いでいます。コンストラクタでも防御的プログラミングとして負の残高をチェックしています。",
  },
  {
    type: "code_writing",
    id: "8-cw-2",
    description:
      "以下の仕様を持つCounterクラスを作成してください。\n1. private static フィールド: totalCount（全インスタンスで共有、初期値0）\n2. private フィールド: id（int型、各インスタンス固有）\n3. コンストラクタ: 生成時にtotalCountをインクリメントし、その値をidに設定\n4. getId() メソッド: idを返す\n5. static getTotalCount() メソッド: totalCountを返す\n6. mainメソッドで3つのインスタンスを作成し、各idとtotalCountを出力",
    starterCode: `public class Counter {
    // ここにコードを書いてください

}`,
    expectedOutput: "id: 1\nid: 2\nid: 3\ntotal: 3",
    keywords: ["private", "static", "this", "new"],
    sampleAnswer: `public class Counter {
    private static int totalCount = 0;
    private int id;

    public Counter() {
        totalCount++;
        this.id = totalCount;
    }

    public int getId() {
        return this.id;
    }

    public static int getTotalCount() {
        return totalCount;
    }

    public static void main(String[] args) {
        Counter c1 = new Counter();
        System.out.println("id: " + c1.getId());
        Counter c2 = new Counter();
        System.out.println("id: " + c2.getId());
        Counter c3 = new Counter();
        System.out.println("id: " + c3.getId());
        System.out.println("total: " + Counter.getTotalCount());
    }
}`,
    explanation:
      "`static` フィールドはクラスに1つだけ存在し、すべてのインスタンスで共有されます。`id` は各インスタンス固有のインスタンスフィールドです。コンストラクタで `totalCount` をインクリメントすることで、生成されたインスタンスの通し番号を管理できます。`static` メソッドはインスタンスなしで `クラス名.メソッド名()` で呼び出せます。",
  },
  {
    type: "code_writing",
    id: "8-cw-3",
    description:
      "以下の仕様を持つStudentクラスを作成してください。\n1. private フィールド: name（String）、scores（int配列）\n2. コンストラクタ: nameとscores（可変長引数 int... scores）を受け取る\n3. getAverage() メソッド: 点数の平均をdoubleで返す（点数が0個の場合は0.0）\n4. getHighest() メソッド: 最高点をintで返す（点数が0個の場合は0）\n5. toString() メソッド: \"name: [name], avg: [平均], highest: [最高点]\" の形式\n6. mainメソッドで \"Tanaka\" の点数 85, 92, 78, 96 でテスト",
    starterCode: `public class Student {
    // ここにコードを書いてください

}`,
    expectedOutput: "name: Tanaka, avg: 87.75, highest: 96",
    keywords: ["private", "this", "int...", "for", "return"],
    sampleAnswer: `public class Student {
    private String name;
    private int[] scores;

    public Student(String name, int... scores) {
        this.name = name;
        this.scores = scores;
    }

    public double getAverage() {
        if (scores.length == 0) return 0.0;
        int sum = 0;
        for (int s : scores) {
            sum += s;
        }
        return (double) sum / scores.length;
    }

    public int getHighest() {
        if (scores.length == 0) return 0;
        int max = scores[0];
        for (int s : scores) {
            if (s > max) max = s;
        }
        return max;
    }

    @Override
    public String toString() {
        return "name: " + name + ", avg: " + getAverage() + ", highest: " + getHighest();
    }

    public static void main(String[] args) {
        Student s = new Student("Tanaka", 85, 92, 78, 96);
        System.out.println(s);
    }
}`,
    explanation:
      "可変長引数 `int... scores` をコンストラクタで使用することで、柔軟な初期化が可能です。内部では配列として保持されます。`getAverage()` と `getHighest()` はデータ処理メソッドとして、配列の空チェック（防御的プログラミング）を含みます。`toString()` 内で他のメソッドを呼び出すことで、ロジックの重複を避けています。",
  },
  {
    type: "code_writing",
    id: "8-cw-4",
    description:
      "以下の仕様を持つImmutablePointクラス（不変クラス）を作成してください。\n1. private final フィールド: x（int）、y（int）\n2. コンストラクタ: xとyを受け取る\n3. getX(), getY() メソッド: 各座標を返す（setterは作らない）\n4. translate(int dx, int dy) メソッド: 座標を移動した**新しい**ImmutablePointオブジェクトを返す（元のオブジェクトは変更しない）\n5. toString() メソッド: \"(x, y)\" の形式\n6. mainメソッドで元の点と移動後の点が別オブジェクトであることを確認",
    starterCode: `public class ImmutablePoint {
    // ここにコードを書いてください

}`,
    expectedOutput: "(3, 5)\n(5, 8)\n(3, 5)",
    keywords: ["private", "final", "new", "return"],
    sampleAnswer: `public class ImmutablePoint {
    private final int x;
    private final int y;

    public ImmutablePoint(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    public ImmutablePoint translate(int dx, int dy) {
        return new ImmutablePoint(this.x + dx, this.y + dy);
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }

    public static void main(String[] args) {
        ImmutablePoint p1 = new ImmutablePoint(3, 5);
        System.out.println(p1);
        ImmutablePoint p2 = p1.translate(2, 3);
        System.out.println(p2);
        System.out.println(p1);
    }
}`,
    explanation:
      "不変クラス（Immutable Class）はオブジェクト生成後に状態を変更できないクラスです。`final` フィールドにすることで再代入を防ぎ、setterを提供しません。`translate` のような操作メソッドは新しいオブジェクトを返します。String クラスも同じ設計パターンで、スレッドセーフ性やバグの防止に有効です。",
  },
  {
    type: "code_writing",
    id: "8-cw-5",
    description:
      "以下の仕様を持つInventoryクラスを作成してください。\n1. private フィールド: items（String配列、最大10個）、count（現在のアイテム数）\n2. コンストラクタ: 空の在庫で初期化\n3. addItem(String item): アイテムを追加（満杯ならfalseを返す）\n4. removeItem(String item): 指定アイテムを削除して詰める（見つからなければfalseを返す）\n5. contains(String item): アイテムの存在確認\n6. getCount(): 現在のアイテム数を返す\n7. toString(): 全アイテムをカンマ区切りで返す",
    starterCode: `public class Inventory {
    // ここにコードを書いてください

}`,
    keywords: ["private", "new", "boolean", "for", "equals"],
    sampleAnswer: `public class Inventory {
    private String[] items;
    private int count;

    public Inventory() {
        this.items = new String[10];
        this.count = 0;
    }

    public boolean addItem(String item) {
        if (count >= items.length) {
            return false;
        }
        items[count] = item;
        count++;
        return true;
    }

    public boolean removeItem(String item) {
        for (int i = 0; i < count; i++) {
            if (items[i].equals(item)) {
                for (int j = i; j < count - 1; j++) {
                    items[j] = items[j + 1];
                }
                items[count - 1] = null;
                count--;
                return true;
            }
        }
        return false;
    }

    public boolean contains(String item) {
        for (int i = 0; i < count; i++) {
            if (items[i].equals(item)) {
                return true;
            }
        }
        return false;
    }

    public int getCount() {
        return count;
    }

    @Override
    public String toString() {
        if (count == 0) return "[]";
        String result = "[";
        for (int i = 0; i < count; i++) {
            result += items[i];
            if (i < count - 1) result += ", ";
        }
        return result + "]";
    }

    public static void main(String[] args) {
        Inventory inv = new Inventory();
        inv.addItem("Sword");
        inv.addItem("Shield");
        inv.addItem("Potion");
        System.out.println(inv);
        inv.removeItem("Shield");
        System.out.println(inv);
        System.out.println(inv.contains("Sword"));
        System.out.println(inv.getCount());
    }
}`,
    explanation:
      "配列ベースのデータ管理クラスです。`addItem` は末尾に追加、`removeItem` は要素を削除後に後続要素をシフトして詰めます。文字列比較には `==` ではなく `equals()` を使用することが重要です。`count` でアクティブな要素数を管理することで、配列の有効範囲を把握します。このようなクラス設計はArrayListの内部実装に似ています。",
  },
];
