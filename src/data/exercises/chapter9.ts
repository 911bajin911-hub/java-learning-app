import { Exercise } from "@/types/exercise";

export const chapter9Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "9-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Animal {\n    String name = \"Animal\";\n    void speak() {\n        System.out.println(\"...\");\n    }\n}\nclass Dog extends Animal {\n    String name = \"Dog\";\n    void speak() {\n        System.out.println(\"Woof!\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.name);\n        a.speak();\n    }\n}\n```",
    options: [
      "Animal\\nWoof!",
      "Dog\\nWoof!",
      "Animal\\n...",
      "Dog\\n...",
    ],
    correctIndexes: [0],
    explanation:
      "フィールドはコンパイル時の型（Animal）で解決されるため `a.name` は `\"Animal\"` になります。一方、メソッドは実行時の型（Dog）で動的に解決されるため `a.speak()` は `\"Woof!\"` を出力します。フィールドには多態性（ポリモーフィズム）が適用されないことがポイントです。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-2",
    question:
      "Javaの継承について正しいものをすべて選びなさい。",
    options: [
      "Javaではクラスの多重継承が可能である",
      "すべてのクラスは暗黙的にObjectクラスを継承する",
      "サブクラスはスーパークラスのprivateメンバーにアクセスできない",
      "finalクラスを継承することができる",
    ],
    correctIndexes: [1, 2],
    explanation:
      "Javaではクラスの多重継承はサポートされていません（インターフェースの多重実装は可能）。すべてのクラスは `Object` クラスを暗黙的に継承します。サブクラスはスーパークラスの `private` メンバーに直接アクセスできません（getter/setterなど経由する必要があります）。`final` クラスは継承禁止です。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-3",
    question:
      "次のコードはコンパイルエラーになります。その理由として正しいものはどれですか？\n```java\nclass Parent {\n    Parent(int x) {\n        System.out.println(\"Parent: \" + x);\n    }\n}\nclass Child extends Parent {\n    Child() {\n        System.out.println(\"Child\");\n    }\n}\n```",
    options: [
      "Parentクラスにデフォルトコンストラクタがないため",
      "Childクラスにsuper()呼び出しがないため",
      "コンストラクタは継承できないため",
      "ChildクラスのコンストラクタがPublicでないため",
    ],
    correctIndexes: [0],
    explanation:
      "サブクラスのコンストラクタは、明示的に `super(...)` を呼び出さない場合、暗黙的に `super()` （引数なし）を呼び出します。しかし、`Parent` クラスには引数付きコンストラクタのみ定義されているため、デフォルトコンストラクタ `Parent()` が存在せずコンパイルエラーになります。`Child` のコンストラクタ内で `super(値)` を明示的に呼び出す必要があります。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-4",
    question:
      "メソッドオーバーライドの条件として正しいものをすべて選びなさい。",
    options: [
      "メソッド名、引数リスト、戻り値型がスーパークラスと完全に一致する必要がある",
      "アクセス修飾子はスーパークラスより制限を厳しくできない",
      "戻り値型はスーパークラスの戻り値型のサブクラスでもよい（共変戻り値型）",
      "staticメソッドをオーバーライドすることができる",
    ],
    correctIndexes: [1, 2],
    explanation:
      "オーバーライドでは、メソッド名と引数リストは一致する必要がありますが、戻り値型はサブクラス型（共変戻り値型）も許されます。アクセス修飾子はスーパークラスと同じか、より緩い制限にする必要があります（例: `protected` → `public` は可）。`static` メソッドはオーバーライドではなくハイディング（隠蔽）になります。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-5",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass A {\n    A() { System.out.print(\"A\"); }\n}\nclass B extends A {\n    B() { System.out.print(\"B\"); }\n}\nclass C extends B {\n    C() { System.out.print(\"C\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new C();\n    }\n}\n```",
    options: ["CBA", "ABC", "CAB", "BCA"],
    correctIndexes: [1],
    explanation:
      "コンストラクタの呼び出しはスーパークラスから順に実行されます。`new C()` を呼ぶと、まず `A` のコンストラクタ → `B` のコンストラクタ → `C` のコンストラクタの順で実行されるため、出力は `ABC` になります。これはコンストラクタチェーンと呼ばれます。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\nclass Parent {\n    void greet() {\n        System.out.println(\"Hello from Parent\");\n    }\n}\nclass Child extends Parent {\n    @Override\n    void greet() {\n        super.greet();\n        System.out.println(\"Hello from Child\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Child c = new Child();\n        c.greet();\n    }\n}\n```",
    options: [
      "Hello from Parent\\nHello from Child",
      "Hello from Child\\nHello from Parent",
      "Hello from Child",
      "Hello from Parent",
    ],
    correctIndexes: [0],
    explanation:
      "サブクラスのオーバーライドメソッド内で `super.greet()` を呼ぶことで、スーパークラスのメソッドを実行できます。実行順序は `super.greet()` が先に実行され \"Hello from Parent\" を出力し、次にサブクラスの処理で \"Hello from Child\" が出力されます。`super` を使うことでスーパークラスの機能を拡張できます。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-7",
    question:
      "次のコードについて正しい記述はどれですか？\n```java\nclass Animal {\n    protected void eat() {\n        System.out.println(\"eating\");\n    }\n}\nclass Cat extends Animal {\n    @Override\n    void eat() {\n        System.out.println(\"cat eating\");\n    }\n}\n```",
    options: [
      "正常にコンパイルできる",
      "コンパイルエラー：アクセス修飾子がより制限的",
      "コンパイルエラー：@Overrideが不正",
      "実行時にClassCastExceptionが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "オーバーライド時のアクセス修飾子は、スーパークラスと同じかより緩い（広い）アクセスにする必要があります。スーパークラスでは `protected` ですが、サブクラスではデフォルト（パッケージプライベート）になっており、これは `protected` より制限的です。`public` または `protected` にする必要があります。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-8",
    question:
      "次のコードの出力結果は何ですか？\n```java\nclass Base {\n    int x = 10;\n    Base() {\n        show();\n    }\n    void show() {\n        System.out.println(\"Base: \" + x);\n    }\n}\nclass Derived extends Base {\n    int x = 20;\n    @Override\n    void show() {\n        System.out.println(\"Derived: \" + x);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Derived();\n    }\n}\n```",
    options: [
      "Base: 10",
      "Derived: 20",
      "Derived: 0",
      "コンパイルエラー",
    ],
    correctIndexes: [2],
    explanation:
      "これはJava認定試験の難問です。`new Derived()` を呼ぶと、まずBaseのコンストラクタが実行されます。そこで `show()` が呼ばれますが、実際のオブジェクトはDerived型なのでDerivedの `show()` が呼ばれます。しかし、この時点ではDerivedの `x` はまだ初期化されていない（デフォルト値0）ため、\"Derived: 0\" が出力されます。コンストラクタ内でオーバーライド可能なメソッドを呼ぶのは危険です。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-9",
    question:
      "次のコードについて正しいものはどれですか？\n```java\nclass Animal {\n    static void info() {\n        System.out.println(\"Animal\");\n    }\n}\nclass Dog extends Animal {\n    static void info() {\n        System.out.println(\"Dog\");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        a.info();\n    }\n}\n```",
    options: [
      "\"Dog\" が出力される",
      "\"Animal\" が出力される",
      "コンパイルエラー",
      "実行時エラー",
    ],
    correctIndexes: [1],
    explanation:
      "staticメソッドはオーバーライドではなく**隠蔽（ハイディング）**されます。staticメソッドの呼び出しはコンパイル時の型（宣言された型）で解決されます。変数 `a` の宣言型はAnimalなので、`a.info()` はAnimalの `info()` を呼び出し、\"Animal\" が出力されます。インスタンスメソッドとは異なり、ポリモーフィズムは適用されません。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-10",
    question:
      "ObjectクラスのメソッドとしてJavaに存在するものをすべて選びなさい。",
    options: [
      "toString()",
      "equals(Object obj)",
      "hashCode()",
      "compareTo(Object obj)",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "`toString()`, `equals(Object)`, `hashCode()` はすべてObjectクラスのメソッドです。`compareTo()` は `Comparable` インターフェースのメソッドであり、Objectクラスには含まれません。Objectクラスには他にも `clone()`, `getClass()`, `finalize()`, `wait()`, `notify()`, `notifyAll()` があります。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-11",
    question:
      "次のコードの出力結果は何ですか？\n```java\nclass Shape {\n    String getType() {\n        return \"Shape\";\n    }\n}\nclass Circle extends Shape {\n    @Override\n    String getType() {\n        return \"Circle\";\n    }\n}\nclass ColoredCircle extends Circle {\n    @Override\n    String getType() {\n        return \"ColoredCircle\";\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new ColoredCircle();\n        System.out.println(s.getType());\n        System.out.println(s instanceof Circle);\n        System.out.println(s instanceof Shape);\n    }\n}\n```",
    options: [
      "ColoredCircle\\ntrue\\ntrue",
      "Shape\\nfalse\\ntrue",
      "Circle\\ntrue\\ntrue",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "メソッドの動的バインディングにより、実行時の型（ColoredCircle）の `getType()` が呼ばれ \"ColoredCircle\" が出力されます。`instanceof` は実行時の型をチェックし、ColoredCircleはCircleのサブクラスであり、CircleはShapeのサブクラスなので、両方ともtrueになります。継承チェーンのどの親クラスでもtrueです。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-12",
    question:
      "次のコードでコンパイルエラーになる行はどれですか？\n```java\nclass Parent {\n    void method() throws Exception {\n        System.out.println(\"Parent\");\n    }\n}\nclass Child extends Parent {\n    @Override\n    void method() throws RuntimeException {  // 行A\n        System.out.println(\"Child\");\n    }\n}\nclass Child2 extends Parent {\n    @Override\n    void method() throws Exception, Error {  // 行B\n        System.out.println(\"Child2\");\n    }\n}\n```",
    options: [
      "行Aのみ",
      "行Bのみ",
      "行Aと行Bの両方",
      "どちらもコンパイルエラーにならない",
    ],
    correctIndexes: [3],
    explanation:
      "オーバーライド時にスローする例外は、スーパークラスと同じか、そのサブクラスの例外にする必要があります。行A: `RuntimeException` は `Exception` のサブクラスなので有効。行B: `Exception` は同じ型で、`Error` は `Exception` の階層外ですが、`Error` は非検査例外なのでthrows句に追加しても問題ありません。よって両方ともコンパイルエラーにはなりません。",
  },
  {
    type: "multiple_choice",
    id: "9-mc-13",
    question:
      "次のコードの出力結果は何ですか？\n```java\nclass Vehicle {\n    String type = \"Vehicle\";\n    Vehicle() {\n        System.out.print(type + \" \");\n    }\n}\nclass Car extends Vehicle {\n    String type = \"Car\";\n    Car() {\n        System.out.print(type + \" \");\n    }\n}\nclass SportsCar extends Car {\n    String type = \"SportsCar\";\n    SportsCar() {\n        System.out.print(type + \" \");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        SportsCar sc = new SportsCar();\n    }\n}\n```",
    options: [
      "Vehicle Car SportsCar ",
      "SportsCar Car Vehicle ",
      "SportsCar SportsCar SportsCar ",
      "Vehicle Vehicle Vehicle ",
    ],
    correctIndexes: [0],
    explanation:
      "コンストラクタはスーパークラスから順に実行されます。各コンストラクタ内の `type` はそれぞれのクラスで定義されたフィールドを参照します（フィールドの隠蔽）。Vehicleのコンストラクタでは \"Vehicle\"、Carのコンストラクタでは \"Car\"、SportsCarのコンストラクタでは \"SportsCar\" が出力されます。フィールドはコンパイル時に解決されるため、各クラス内の `type` は自分のクラスのフィールドを指します。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-1",
    description:
      "サブクラスからスーパークラスのコンストラクタを呼び出すコードを完成させてください。",
    code: `class Vehicle {
    String type;
    Vehicle(String type) {
        this.type = type;
    }
}
class Car extends Vehicle {
    Car() {
        ____("Car");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["super"] },
    ],
    explanation:
      "`super()` を使うことでスーパークラスのコンストラクタを呼び出すことができます。`super()` はコンストラクタの最初の文として記述する必要があります。ここでは `super(\"Car\")` で `Vehicle(String type)` を呼び出しています。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-2",
    description:
      "メソッドオーバーライドのコードを完成させてください。@Overrideアノテーションとsuperを使ってスーパークラスのメソッドも呼び出します。",
    code: `class Shape {
    double getArea() {
        return 0;
    }
}
class Circle extends Shape {
    double radius;
    Circle(double radius) {
        this.radius = radius;
    }
    ____
    double getArea() {
        return Math.PI * radius * radius;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["@Override"] },
    ],
    explanation:
      "`@Override` アノテーションはメソッドオーバーライドを明示するために使用します。必須ではありませんが、付けることでコンパイラがオーバーライドの正当性をチェックしてくれるため、メソッド名のタイプミスなどを防げます。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-3",
    description:
      "クラスの継承を禁止するキーワードを使ってコードを完成させてください。",
    code: `____ class ImmutableConfig {
    private final String value;
    ImmutableConfig(String value) {
        this.value = value;
    }
    String getValue() {
        return value;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["final"] },
    ],
    explanation:
      "`final` キーワードをクラス宣言に付けると、そのクラスを継承することができなくなります。`String` クラスや `Integer` クラスなどのラッパークラスも `final` クラスです。セキュリティや不変性を保証したい場合に使用します。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-4",
    description:
      "instanceof演算子を使って型チェックとキャストを行うコードを完成させてください。",
    code: `class Animal {
    void eat() { System.out.println("eating"); }
}
class Dog extends Animal {
    void bark() { System.out.println("Woof!"); }
}

Animal a = new Dog();
if (a ____ Dog) {
    Dog d = (____) a;
    d.bark();
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["instanceof"] },
      { id: "b2", acceptedAnswers: ["Dog"] },
    ],
    explanation:
      "`instanceof` 演算子は、オブジェクトが指定した型（またはそのサブクラス）のインスタンスであるかを判定します。キャスト前に `instanceof` でチェックすることで、`ClassCastException` を防げます。`(Dog) a` はダウンキャスト（スーパークラスの参照からサブクラスへのキャスト）です。Java 16以降では `if (a instanceof Dog d)` のようにパターンマッチングも使用できます。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-5",
    description:
      "メソッドオーバーライドで super を使ってスーパークラスのメソッドを呼び出しながら機能を拡張するコードを完成させてください。",
    code: `class Logger {
    String format(String message) {
        return "[LOG] " + message;
    }
}
class TimestampLogger extends Logger {
    @Override
    String format(String message) {
        String base = ____.format(message);
        return "2024-01-01 " + ____;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["super"] },
      { id: "b2", acceptedAnswers: ["base"] },
    ],
    explanation:
      "`super.format(message)` でスーパークラスのメソッドを呼び出し、その結果を利用して拡張します。スーパークラスの処理結果を変数 `base` に格納し、タイムスタンプを先頭に付加しています。このパターンは「機能の拡張」として頻繁に使われ、スーパークラスのロジックを再利用しながら追加機能を加えます。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-6",
    description:
      "継承関係にあるクラスの宣言を完成させてください。AnimalクラスをDogクラスが継承し、finalメソッドをオーバーライドできないことを示すコードです。",
    code: `class Animal {
    ____ void sleep() {
        System.out.println("sleeping...");
    }
    void move() {
        System.out.println("moving...");
    }
}
class Dog ____ Animal {
    @Override
    void move() {
        System.out.println("running...");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["final"] },
      { id: "b2", acceptedAnswers: ["extends"] },
    ],
    explanation:
      "`final` をメソッドに付けると、サブクラスでそのメソッドをオーバーライドできなくなります。`sleep()` は `final` なのでDogでオーバーライドするとコンパイルエラーです。一方 `move()` は `final` ではないのでオーバーライド可能です。`extends` キーワードでクラスを継承します。",
  },
  {
    type: "fill_in_blank",
    id: "9-fb-7",
    description:
      "ポリモーフィズム（多態性）を利用して、スーパークラス型の配列にサブクラスのインスタンスを格納するコードを完成させてください。",
    code: `class Shape {
    double getArea() { return 0; }
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    double getArea() { return w * h; }
}
class Tri extends Shape {
    double b, h;
    Tri(double b, double h) { this.b = b; this.h = h; }
    double getArea() { return b * h / 2; }
}

____[] shapes = { new Rect(3, 4), new Tri(6, 5) };
for (Shape s : shapes) {
    System.out.println(s.____());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Shape"] },
      { id: "b2", acceptedAnswers: ["getArea"] },
    ],
    explanation:
      "ポリモーフィズムにより、スーパークラス型（Shape）の配列にサブクラスのインスタンスを格納できます。`s.getArea()` を呼ぶと、実行時の型に基づいて適切なメソッドが呼び出されます。RectならRectの `getArea()`、TriならTriの `getArea()` が実行されます。これがポリモーフィズムの力です。",
  },
  {
    type: "code_writing",
    id: "9-cw-1",
    description:
      "Employeeクラスを継承したManagerクラスを作成してください。Managerクラスは部下の人数（subordinates）をフィールドとして持ち、getInfo()メソッドをオーバーライドして名前と部下の人数を返すようにしてください。",
    starterCode: `class Employee {
    String name;
    Employee(String name) {
        this.name = name;
    }
    String getInfo() {
        return "Employee: " + name;
    }
}

// Managerクラスをここに作成してください
`,
    expectedOutput: "Manager: Tanaka, Subordinates: 5",
    keywords: ["extends", "super", "@Override"],
    sampleAnswer: `class Employee {
    String name;
    Employee(String name) {
        this.name = name;
    }
    String getInfo() {
        return "Employee: " + name;
    }
}

class Manager extends Employee {
    int subordinates;

    Manager(String name, int subordinates) {
        super(name);
        this.subordinates = subordinates;
    }

    @Override
    String getInfo() {
        return "Manager: " + name + ", Subordinates: " + subordinates;
    }
}`,
    explanation:
      "`extends` キーワードで `Employee` を継承し、`super(name)` で親クラスのコンストラクタを呼び出します。`@Override` アノテーションを付けて `getInfo()` メソッドをオーバーライドすることで、`Manager` 固有の情報を返すようにします。",
  },
  {
    type: "code_writing",
    id: "9-cw-2",
    description:
      "ObjectクラスのtoString()メソッドとequals()メソッドをオーバーライドしたBookクラスを作成してください。Bookクラスはtitle（String）とisbn（String）フィールドを持ち、isbnが等しい場合にequalsがtrueを返すようにしてください。",
    starterCode: `public class Book {
    private String title;
    private String isbn;

    public Book(String title, String isbn) {
        this.title = title;
        this.isbn = isbn;
    }

    // toString() と equals() をオーバーライドしてください

}`,
    keywords: ["@Override", "toString", "equals", "instanceof"],
    sampleAnswer: `public class Book {
    private String title;
    private String isbn;

    public Book(String title, String isbn) {
        this.title = title;
        this.isbn = isbn;
    }

    @Override
    public String toString() {
        return "Book{title='" + title + "', isbn='" + isbn + "'}";
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (!(obj instanceof Book)) return false;
        Book other = (Book) obj;
        return this.isbn.equals(other.isbn);
    }
}`,
    explanation:
      "`Object` クラスの `toString()` と `equals()` をオーバーライドすることで、オブジェクトの文字列表現と等価性の定義をカスタマイズできます。`equals()` では、まず同一参照チェック、次に `instanceof` による型チェック、最後にフィールドの比較を行うのが一般的なパターンです。`equals()` をオーバーライドする際は `hashCode()` もオーバーライドするのがベストプラクティスです。",
  },
  {
    type: "code_writing",
    id: "9-cw-3",
    description:
      "以下の継承階層を作成してください。\n1. Vehicleクラス（スーパークラス）\n   - フィールド: brand（String）、speed（int、初期値0）\n   - コンストラクタ: brandを受け取る\n   - accelerate(int amount): speedにamountを加算\n   - getInfo(): \"brand: [brand], speed: [speed]km/h\" を返す\n2. ElectricCarクラス（Vehicleを継承）\n   - フィールド: battery（int、0〜100）\n   - コンストラクタ: brandとbatteryを受け取る\n   - accelerateをオーバーライド: バッテリーが0以下なら加速しない。加速時にbatteryを5減らす\n   - getInfoをオーバーライド: 親のgetInfo + \", battery: [battery]%\" を返す\n3. mainメソッドでテスト",
    starterCode: `// Vehicleクラスを作成してください

// ElectricCarクラスを作成してください

`,
    expectedOutput: "brand: Tesla, speed: 30km/h, battery: 90%",
    keywords: ["extends", "super", "@Override", "protected"],
    sampleAnswer: `class Vehicle {
    protected String brand;
    protected int speed;

    Vehicle(String brand) {
        this.brand = brand;
        this.speed = 0;
    }

    void accelerate(int amount) {
        speed += amount;
    }

    String getInfo() {
        return "brand: " + brand + ", speed: " + speed + "km/h";
    }
}

class ElectricCar extends Vehicle {
    private int battery;

    ElectricCar(String brand, int battery) {
        super(brand);
        this.battery = Math.min(100, Math.max(0, battery));
    }

    @Override
    void accelerate(int amount) {
        if (battery <= 0) {
            return;
        }
        super.accelerate(amount);
        battery -= 5;
        if (battery < 0) battery = 0;
    }

    @Override
    String getInfo() {
        return super.getInfo() + ", battery: " + battery + "%";
    }

    public static void main(String[] args) {
        ElectricCar ec = new ElectricCar("Tesla", 100);
        ec.accelerate(10);
        ec.accelerate(10);
        ec.accelerate(10);
        System.out.println(ec.getInfo());
    }
}`,
    explanation:
      "この例では継承の主要な概念を活用しています。`super(brand)` で親のコンストラクタを呼び、`super.accelerate(amount)` で親の加速処理を再利用しつつバッテリー管理を追加しています。`super.getInfo()` で親の情報に電池情報を連結する形で `getInfo()` を拡張しています。`protected` フィールドによりサブクラスからのアクセスを許可しつつ、外部からの直接アクセスは制限しています。",
  },
  {
    type: "code_writing",
    id: "9-cw-4",
    description:
      "ポリモーフィズムを活用した図形の面積計算システムを作成してください。\n1. Shapeクラス（スーパークラス）\n   - abstract的な役割: getName()で\"Shape\"を返す、getArea()で0.0を返す\n2. Circleクラス: 半径radiusを持ち、面積 = π * r * r\n3. Rectangleクラス: 幅widthと高さheightを持ち、面積 = width * height\n4. Triangleクラス: 底辺baseと高さheightを持ち、面積 = base * height / 2\n5. mainメソッドでShape配列に3つの図形を格納し、ループで全図形の名前と面積を出力",
    starterCode: `// ここにShape, Circle, Rectangle, Triangleクラスを作成してください

`,
    keywords: ["extends", "super", "@Override", "Math.PI"],
    sampleAnswer: `class Shape {
    String getName() {
        return "Shape";
    }

    double getArea() {
        return 0.0;
    }
}

class Circle extends Shape {
    double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    String getName() {
        return "Circle";
    }

    @Override
    double getArea() {
        return Math.PI * radius * radius;
    }
}

class Rectangle extends Shape {
    double width, height;

    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    String getName() {
        return "Rectangle";
    }

    @Override
    double getArea() {
        return width * height;
    }
}

class Triangle extends Shape {
    double base, height;

    Triangle(double base, double height) {
        this.base = base;
        this.height = height;
    }

    @Override
    String getName() {
        return "Triangle";
    }

    @Override
    double getArea() {
        return base * height / 2;
    }

    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(5),
            new Rectangle(4, 6),
            new Triangle(3, 8)
        };
        for (Shape s : shapes) {
            System.out.println(s.getName() + ": " + s.getArea());
        }
    }
}`,
    explanation:
      "ポリモーフィズムの実践的な例です。Shape型の配列に異なるサブクラスのオブジェクトを格納し、同じメソッド呼び出し（`getArea()`）で各図形固有の計算が実行されます。新しい図形クラスを追加する場合も、Shapeを継承するだけで既存のループコードを変更する必要がありません。これがオープン・クローズドの原則（拡張に開いて修正に閉じる）です。",
  },
  {
    type: "code_writing",
    id: "9-cw-5",
    description:
      "以下の仕様でequals()、hashCode()、toString()をオーバーライドした完全なStudentクラスを作成してください。\n1. フィールド: studentId（String）、name（String）、grade（int）\n2. コンストラクタ: 全フィールドを受け取る\n3. equals(): studentIdが等しければtrueを返す\n4. hashCode(): studentIdのハッシュコードを返す\n5. toString(): \"Student{id='studentId', name='name', grade=grade}\" 形式\n6. mainメソッドで同じIDの2つのStudentを作成し、equalsがtrueになることを確認\n7. 異なるIDのStudentとはequalsがfalseになることも確認",
    starterCode: `public class Student {
    // ここにコードを書いてください

}`,
    expectedOutput: "true\nfalse\nStudent{id='S001', name='Tanaka', grade=3}",
    keywords: ["@Override", "equals", "hashCode", "instanceof", "Objects"],
    sampleAnswer: `public class Student {
    private String studentId;
    private String name;
    private int grade;

    public Student(String studentId, String name, int grade) {
        this.studentId = studentId;
        this.name = name;
        this.grade = grade;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (!(obj instanceof Student)) return false;
        Student other = (Student) obj;
        return this.studentId.equals(other.studentId);
    }

    @Override
    public int hashCode() {
        return studentId.hashCode();
    }

    @Override
    public String toString() {
        return "Student{id='" + studentId + "', name='" + name + "', grade=" + grade + "}";
    }

    public static void main(String[] args) {
        Student s1 = new Student("S001", "Tanaka", 3);
        Student s2 = new Student("S001", "Suzuki", 2);
        Student s3 = new Student("S002", "Yamada", 1);
        System.out.println(s1.equals(s2));
        System.out.println(s1.equals(s3));
        System.out.println(s1);
    }
}`,
    explanation:
      "`equals()` と `hashCode()` のオーバーライドは、HashMapやHashSetでオブジェクトを正しく扱うために不可欠です。**equalsがtrueなら、hashCodeも同じ値を返す**必要があります（逆は必須ではない）。ここではstudentIdを等価性の基準としているため、hashCodeもstudentIdから生成します。`instanceof` チェックとnullチェック（instanceofはnullに対してfalseを返す）は、堅牢なequals実装の定番パターンです。",
  },
];
