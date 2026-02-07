import { Exercise } from "@/types/exercise";

export const chapter11Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "11-mc-1",
    question:
      "抽象クラスについて正しいものをすべて選びなさい。",
    options: [
      "抽象クラスはインスタンス化できない",
      "抽象クラスは抽象メソッドを持たなくてもよい",
      "抽象メソッドにはメソッド本体（実装）を記述できる",
      "抽象クラスはコンストラクタを持つことができる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "抽象クラスは `new` でインスタンス化できません。抽象クラスは必ずしも抽象メソッドを持つ必要はなく、具象メソッドのみでも定義できます。抽象メソッドには本体を記述できません（`abstract void method();` のようにセミコロンで終わる）。抽象クラスはコンストラクタを持てますが、サブクラスからのみ呼び出せます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-2",
    question:
      "次のコードの問題点はどれですか？\n```java\ninterface Flyable {\n    void fly();\n    private void log() {\n        System.out.println(\"Flying\");\n    }\n}\ninterface Swimmable {\n    void swim();\n    default void move() {\n        System.out.println(\"Swimming\");\n    }\n}\nclass Duck implements Flyable, Swimmable {\n    public void fly() { System.out.println(\"Fly\"); }\n    public void swim() { System.out.println(\"Swim\"); }\n}\n```",
    options: [
      "インターフェースにprivateメソッドは定義できない",
      "問題なくコンパイルできる",
      "Duckクラスでmove()をオーバーライドしなければならない",
      "インターフェースのメソッドはpublicにしなければならない",
    ],
    correctIndexes: [1],
    explanation:
      "Java 9以降、インターフェースに `private` メソッドを定義できます（`default` メソッドや他の `private` メソッドから呼び出すヘルパーとして使用）。`default` メソッドの `move()` はオーバーライドが任意です。`Duck` は `fly()` と `swim()` を正しく実装しているため、問題なくコンパイルできます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-3",
    question:
      "次のコードはコンパイルエラーになります。原因として正しいものはどれですか？\n```java\ninterface A {\n    default void greet() { System.out.println(\"A\"); }\n}\ninterface B {\n    default void greet() { System.out.println(\"B\"); }\n}\nclass C implements A, B {\n}\n```",
    options: [
      "2つのインターフェースを同時に実装できないため",
      "defaultメソッドの競合が解決されていないため",
      "interfaceにdefaultメソッドは定義できないため",
      "クラスCにコンストラクタがないため",
    ],
    correctIndexes: [1],
    explanation:
      "2つのインターフェースが同じシグネチャの `default` メソッドを持つ場合、実装クラスでそのメソッドをオーバーライドして競合を解決する必要があります。解決方法の一つとして、`A.super.greet()` や `B.super.greet()` を使って特定のインターフェースの実装を呼び出すことができます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-4",
    question:
      "Java 17で導入されたsealedクラスについて正しいものをすべて選びなさい。",
    options: [
      "sealedクラスのサブクラスはpermitsで指定する必要がある",
      "sealedクラスのサブクラスはfinal、sealed、non-sealedのいずれかで宣言する必要がある",
      "sealedクラスは別のパッケージのクラスをサブクラスとして許可できない（Java 17時点）",
      "sealedインターフェースも定義できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "`sealed` クラスは `permits` 句でサブクラスを明示的に制限します。サブクラスは `final`（それ以上の継承を禁止）、`sealed`（さらに制限付きで継承を許可）、`non-sealed`（制限なしで継承を許可）のいずれかで宣言する必要があります。`sealed` インターフェースも同様に定義できます。サブクラスは同じモジュールまたは同じパッケージ内（無名モジュールの場合）に存在する必要がありますが、同パッケージ内であれば問題ありません。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-5",
    question:
      "インターフェースのstaticメソッドについて正しいものはどれですか？\n```java\ninterface Calculator {\n    static int add(int a, int b) {\n        return a + b;\n    }\n}\nclass MyCalc implements Calculator {}\n```",
    options: [
      "MyCalc.add(1, 2) で呼び出せる",
      "Calculator.add(1, 2) で呼び出せる",
      "インターフェースにstaticメソッドは定義できない",
      "staticメソッドにはメソッド本体を書けない",
    ],
    correctIndexes: [1],
    explanation:
      "インターフェースの `static` メソッドはインターフェース名でのみ呼び出せます（`Calculator.add(1, 2)`）。クラスの `static` メソッドとは異なり、実装クラス名では呼び出せません（`MyCalc.add(1, 2)` はコンパイルエラー）。これはインターフェースの `static` メソッドが継承されないためです。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nabstract class Animal {\n    String name;\n    Animal(String name) {\n        this.name = name;\n        System.out.println(\"Animal: \" + name);\n    }\n    abstract void sound();\n}\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n        System.out.println(\"Dog: \" + name);\n    }\n    void sound() { System.out.println(\"Woof\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog d = new Dog(\"Pochi\");\n    }\n}\n```",
    options: [
      "Dog: Pochi",
      "Animal: Pochi\\nDog: Pochi",
      "Dog: Pochi\\nAnimal: Pochi",
      "コンパイルエラー：抽象クラスはコンストラクタを持てない",
    ],
    correctIndexes: [1],
    explanation:
      "抽象クラスはコンストラクタを持つことができ、サブクラスのコンストラクタから `super()` で呼び出せます。コンストラクタの実行順序は親クラス → 子クラスなので、まず `Animal` のコンストラクタが実行されて「Animal: Pochi」、次に `Dog` のコンストラクタが実行されて「Dog: Pochi」が出力されます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-7",
    question:
      "次のコードについて正しいものはどれですか？\n```java\ninterface Drawable {\n    int DEFAULT_SIZE = 100;\n    void draw();\n}\n```",
    options: [
      "DEFAULT_SIZEはインスタンスごとに異なる値を持てる",
      "DEFAULT_SIZEは暗黙的にpublic static finalである",
      "DEFAULT_SIZEはインターフェースの実装クラスで値を変更できる",
      "インターフェースにフィールドは定義できない",
    ],
    correctIndexes: [1],
    explanation:
      "インターフェースで定義したフィールドは暗黙的に `public static final` です。明示的にこれらの修飾子を書かなくても自動的に適用されます。そのため、値は定数として扱われ、変更できません。インスタンスごとに異なる値を持つことも不可能です。インターフェースのフィールドは定数の定義に使用されます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-8",
    question:
      "次のコードはコンパイルできますか？\n```java\nabstract class A {\n    abstract void methodA();\n}\nabstract class B extends A {\n    abstract void methodB();\n}\nclass C extends B {\n    void methodA() { System.out.println(\"A\"); }\n    void methodB() { System.out.println(\"B\"); }\n}\n```",
    options: [
      "コンパイルエラー：Bがmethodを実装していないため",
      "コンパイルエラー：抽象クラスは抽象クラスを継承できないため",
      "正常にコンパイルできる",
      "コンパイルエラー：Cが2つの抽象メソッドを実装する必要があるため",
    ],
    correctIndexes: [2],
    explanation:
      "抽象クラスは別の抽象クラスを継承できます。抽象クラス `B` は `A` の `methodA()` を実装する義務がありません（`B` 自身も抽象クラスだから）。具象クラス `C` は `A` の `methodA()` と `B` の `methodB()` の両方を実装しているので、正常にコンパイルできます。選択肢Dの記述は正しい内容ですが、`C` は実際に両方実装しているのでエラーにはなりません。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-9",
    question:
      "関数型インターフェースについて正しいものをすべて選びなさい。",
    options: [
      "抽象メソッドを1つだけ持つインターフェースである",
      "@FunctionalInterfaceアノテーションは必須である",
      "ラムダ式の代入先として使用できる",
      "defaultメソッドやstaticメソッドを持つことができる",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "関数型インターフェースは抽象メソッドを1つだけ持つインターフェースです。`@FunctionalInterface` アノテーションは任意ですが、付けるとコンパイラが検証してくれます。ラムダ式はこの関数型インターフェースの実装として使用できます。`default` メソッドや `static` メソッドは抽象メソッドではないため、いくつあっても関数型インターフェースの条件に影響しません。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\ninterface Greeter {\n    default void greet() {\n        System.out.println(\"Hello from interface\");\n    }\n}\nclass Parent {\n    void greet() {\n        System.out.println(\"Hello from class\");\n    }\n}\nclass Child extends Parent implements Greeter {\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Child().greet();\n    }\n}\n```",
    options: [
      "Hello from interface",
      "Hello from class",
      "コンパイルエラー：競合するメソッド",
      "実行時エラー",
    ],
    correctIndexes: [1],
    explanation:
      "クラスのメソッドはインターフェースの `default` メソッドより優先されます。これは「クラス優先ルール（class wins rule）」と呼ばれます。`Child` は `Parent` の `greet()` を継承し、`Greeter` の `default greet()` より優先されるため、「Hello from class」が出力されます。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-11",
    question:
      "次のコードについて正しいものはどれですか？\n```java\ninterface I1 {\n    void method();\n}\ninterface I2 {\n    void method();\n}\nclass MyClass implements I1, I2 {\n    public void method() {\n        System.out.println(\"Implemented\");\n    }\n}\n```",
    options: [
      "コンパイルエラー：同じシグネチャのメソッドが2つのインターフェースにあるため",
      "正常にコンパイルできる：1つの実装で両方のインターフェースを満たす",
      "コンパイルエラー：MyClassでどちらのインターフェースのメソッドか指定が必要",
      "実行時エラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "2つのインターフェースが同じシグネチャの抽象メソッドを持つ場合、実装クラスで1つの実装を提供すれば両方のインターフェースを満たします。`default` メソッドの場合は競合が発生しますが、抽象メソッド同士の場合は競合しません。これにより、複数のインターフェースを同時に実装しやすくなっています。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-12",
    question:
      "抽象クラスとインターフェースの違いについて正しいものをすべて選びなさい。",
    options: [
      "抽象クラスはインスタンスフィールドを持てるが、インターフェースは持てない",
      "クラスは複数のインターフェースを実装できるが、複数の抽象クラスは継承できない",
      "インターフェースはコンストラクタを持てないが、抽象クラスは持てる",
      "Java 8以降、インターフェースもdefaultメソッドで実装を持てるため、違いはなくなった",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "抽象クラスはインスタンスフィールド（状態）を保持でき、コンストラクタも持てます。クラスは1つの抽象クラスしか継承できませんが、複数のインターフェースを実装できます。インターフェースのフィールドは暗黙的に `public static final`（定数）です。Java 8以降の `default` メソッドにより一部の違いは小さくなりましたが、状態の保持やコンストラクタなど、まだ明確な違いがあります。",
  },
  {
    type: "multiple_choice",
    id: "11-mc-13",
    question:
      "次のsealedインターフェースのコードについて正しいものはどれですか？\n```java\nsealed interface Shape permits Circle, Rectangle, Triangle {}\nfinal class Circle implements Shape {}\nsealed class Rectangle implements Shape permits Square {}\nnon-sealed class Triangle implements Shape {}\nfinal class Square extends Rectangle {}\nclass Hexagon extends Triangle {}\n```",
    options: [
      "コンパイルエラー：HexagonはShapeのpermitsに含まれていない",
      "正常にコンパイルできる",
      "コンパイルエラー：sealedクラスRectangleのサブクラスSquareもpermitsに必要",
      "コンパイルエラー：sealedインターフェースにnon-sealedクラスは使えない",
    ],
    correctIndexes: [1],
    explanation:
      "`Triangle` は `non-sealed` で宣言されているため、制限なく継承できます。`Hexagon` は `Triangle` を継承しますが、`Shape` の `permits` に含まれる必要はありません（`non-sealed` のサブクラスは自由です）。`Rectangle` は `sealed` で `Square` のみを許可しています。このコードは正常にコンパイルできます。`non-sealed` は封印の連鎖を意図的に断ち切るために使用します。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-1",
    description:
      "抽象クラスと抽象メソッドの宣言を完成させてください。",
    code: `____ class Shape {
    String color;

    Shape(String color) {
        this.color = color;
    }

    ____ double area();

    void printInfo() {
        System.out.println(color + ": " + area());
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["abstract"] },
      { id: "b2", acceptedAnswers: ["abstract"] },
    ],
    explanation:
      "`abstract` キーワードでクラスとメソッドを抽象宣言します。抽象クラスは直接インスタンス化できず、抽象メソッドは本体を持ちません。サブクラスで抽象メソッドを実装（オーバーライド）する必要があります。抽象クラスは具象メソッド（`printInfo()`）も持てます。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-2",
    description:
      "defaultメソッドの競合を解決するコードを完成させてください。インターフェースAのdefaultメソッドを明示的に呼び出します。",
    code: `interface A {
    default void hello() { System.out.println("A"); }
}
interface B {
    default void hello() { System.out.println("B"); }
}
class C implements A, B {
    @Override
    public void hello() {
        ____.super.hello();
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["A"] },
    ],
    explanation:
      "`default` メソッドの競合がある場合、実装クラスでオーバーライドし、`インターフェース名.super.メソッド名()` の構文で特定のインターフェースの `default` 実装を呼び出すことができます。`A.super.hello()` は `A` インターフェースの `default hello()` を呼び出します。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-3",
    description:
      "sealedクラスとそのサブクラスの宣言を完成させてください。",
    code: `____ class Shape ____ Circle, Rectangle {
}

____ class Circle extends Shape {
    double radius;
}

non-sealed class Rectangle extends Shape {
    double width, height;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["sealed"] },
      { id: "b2", acceptedAnswers: ["permits"] },
      { id: "b3", acceptedAnswers: ["final"] },
    ],
    explanation:
      "`sealed` キーワードでクラスを封印し、`permits` 句で許可するサブクラスを列挙します。サブクラスは `final`（`Circle` のようにこれ以上の継承を禁止）、`sealed`（さらに制限付き継承を許可）、`non-sealed`（`Rectangle` のように自由な継承を許可）のいずれかで宣言する必要があります。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-4",
    description:
      "関数型インターフェースとラムダ式を使ったコードを完成させてください。",
    code: `@FunctionalInterface
interface StringProcessor {
    String ____(String input);
}

public class Main {
    public static void main(String[] args) {
        StringProcessor toUpper = s ____ s.toUpperCase();
        System.out.println(toUpper.process("hello"));
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["process"] },
      { id: "b2", acceptedAnswers: ["->"] },
    ],
    explanation:
      "関数型インターフェースは抽象メソッドを1つだけ持つインターフェースです。ラムダ式 `s -> s.toUpperCase()` は `StringProcessor` の `process` メソッドの実装を提供します。`->` はラムダ式のアロー演算子で、左辺にパラメータ、右辺に本体を記述します。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-5",
    description:
      "インターフェースのprivateメソッドをdefaultメソッドから呼び出すコードを完成させてください。",
    code: `interface Loggable {
    default void logInfo(String msg) {
        log("INFO", msg);
    }

    default void logError(String msg) {
        log("ERROR", msg);
    }

    ____ void log(String level, String msg) {
        System.out.println("[" + level + "] " + msg);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["private"] },
    ],
    explanation:
      "Java 9以降、インターフェースに `private` メソッドを定義できます。`private` メソッドは同じインターフェース内の `default` メソッドや他の `private` メソッドから呼び出すことができ、コードの重複を避けるためのヘルパーメソッドとして活用できます。`private` メソッドは実装クラスからはアクセスできません。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-6",
    description:
      "抽象クラスを継承し、すべての抽象メソッドを実装するコードを完成させてください。",
    code: `abstract class Shape {
    abstract double area();
    abstract double perimeter();

    void display() {
        System.out.println("面積: " + area() + ", 周長: " + perimeter());
    }
}

class Circle ____ Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }

    ____
    double area() { return Math.PI * radius * radius; }

    @Override
    double perimeter() { return 2 * Math.PI * radius; }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["extends"] },
      { id: "b2", acceptedAnswers: ["@Override"] },
    ],
    explanation:
      "抽象クラスを継承するには `extends` キーワードを使います。具象クラスは親クラスのすべての抽象メソッドを実装する必要があります。`@Override` アノテーションは必須ではありませんが、オーバーライドの意図を明示し、シグネチャの誤りをコンパイル時に検出できるため、使用が強く推奨されます。",
  },
  {
    type: "fill_in_blank",
    id: "11-fb-7",
    description:
      "インターフェースを実装し、複数のインターフェースを同時に実装するコードを完成させてください。",
    code: `interface Printable {
    void print();
}
interface Serializable {
    void serialize();
}

class Report ____ Printable, ____ {
    public void print() {
        System.out.println("Printing report...");
    }
    public void serialize() {
        System.out.println("Serializing report...");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["implements"] },
      { id: "b2", acceptedAnswers: ["Serializable"] },
    ],
    explanation:
      "`implements` キーワードの後にカンマ区切りで複数のインターフェースを指定できます。クラスは複数のインターフェースを実装できます（多重継承はクラスでは不可ですが、インターフェースでは可能）。実装クラスは各インターフェースのすべての抽象メソッドを実装する必要があります。",
  },
  {
    type: "code_writing",
    id: "11-cw-1",
    description:
      "Printableインターフェースを定義し、それを実装するDocumentクラスとImageクラスを作成してください。Printableにはprint()抽象メソッドとgetTimestamp()のdefaultメソッド（現在時刻を返す）を定義してください。",
    starterCode: `import java.time.LocalDateTime;

// Printableインターフェースをここに定義

// DocumentクラスとImageクラスをここに定義

public class Main {
    public static void main(String[] args) {
        Printable[] items = { new Document("Report"), new Image("photo.png") };
        for (Printable p : items) {
            p.print();
            System.out.println("Time: " + p.getTimestamp());
        }
    }
}`,
    keywords: ["interface", "implements", "default"],
    sampleAnswer: `import java.time.LocalDateTime;

interface Printable {
    void print();

    default String getTimestamp() {
        return LocalDateTime.now().toString();
    }
}

class Document implements Printable {
    String title;

    Document(String title) {
        this.title = title;
    }

    @Override
    public void print() {
        System.out.println("Printing document: " + title);
    }
}

class Image implements Printable {
    String filename;

    Image(String filename) {
        this.filename = filename;
    }

    @Override
    public void print() {
        System.out.println("Printing image: " + filename);
    }
}

public class Main {
    public static void main(String[] args) {
        Printable[] items = { new Document("Report"), new Image("photo.png") };
        for (Printable p : items) {
            p.print();
            System.out.println("Time: " + p.getTimestamp());
        }
    }
}`,
    explanation:
      "インターフェースの `default` メソッドを使うと、共通の実装を提供できます。各クラスは `print()` を実装しつつ、`getTimestamp()` はデフォルト実装をそのまま使えます。必要に応じて `default` メソッドもオーバーライドできます。",
  },
  {
    type: "code_writing",
    id: "11-cw-2",
    description:
      "抽象クラスAbstractLoggerを作成してください。log(String message)抽象メソッドとformatMessage(String message)メソッド（\"[LOG] \" + messageを返す）を持ちます。ConsoleLogger（コンソールに出力）とFileLogger（\"Writing to file: \" + メッセージを出力）の2つのサブクラスを作成し、テンプレートメソッドパターンを実現してください。",
    starterCode: `// AbstractLoggerクラスをここに定義

// ConsoleLoggerとFileLoggerをここに定義

public class Main {
    public static void main(String[] args) {
        AbstractLogger console = new ConsoleLogger();
        AbstractLogger file = new FileLogger();
        console.log("Application started");
        file.log("Application started");
    }
}`,
    expectedOutput: "[LOG] Application started\nWriting to file: [LOG] Application started",
    keywords: ["abstract", "extends", "@Override"],
    sampleAnswer: `abstract class AbstractLogger {
    String formatMessage(String message) {
        return "[LOG] " + message;
    }

    abstract void log(String message);
}

class ConsoleLogger extends AbstractLogger {
    @Override
    void log(String message) {
        System.out.println(formatMessage(message));
    }
}

class FileLogger extends AbstractLogger {
    @Override
    void log(String message) {
        System.out.println("Writing to file: " + formatMessage(message));
    }
}

public class Main {
    public static void main(String[] args) {
        AbstractLogger console = new ConsoleLogger();
        AbstractLogger file = new FileLogger();
        console.log("Application started");
        file.log("Application started");
    }
}`,
    explanation:
      "テンプレートメソッドパターンでは、抽象クラスに共通処理（`formatMessage`）を定義し、変化する部分（`log`）を抽象メソッドとしてサブクラスに委譲します。これにより、共通ロジックを一箇所にまとめつつ、サブクラスごとに異なる振る舞いを実現できます。",
  },
  {
    type: "code_writing",
    id: "11-cw-3",
    description:
      "Comparableインターフェースを実装したStudentクラスを作成してください。Studentはname（String）とscore（int）を持ち、scoreの降順でソートされるようにcompareTo()を実装してください。mainメソッドでArrays.sort()を使ってソートし、結果を出力してください。",
    starterCode: `import java.util.Arrays;

// Studentクラスをここに定義（Comparable<Student>を実装）

public class Main {
    public static void main(String[] args) {
        Student[] students = {
            new Student("Tanaka", 75),
            new Student("Suzuki", 92),
            new Student("Sato", 88)
        };
        Arrays.sort(students);
        for (Student s : students) {
            System.out.println(s);
        }
    }
}`,
    expectedOutput: "Suzuki: 92\nSato: 88\nTanaka: 75",
    keywords: ["implements", "Comparable", "compareTo"],
    sampleAnswer: `import java.util.Arrays;

class Student implements Comparable<Student> {
    String name;
    int score;

    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(other.score, this.score);
    }

    @Override
    public String toString() {
        return name + ": " + score;
    }
}

public class Main {
    public static void main(String[] args) {
        Student[] students = {
            new Student("Tanaka", 75),
            new Student("Suzuki", 92),
            new Student("Sato", 88)
        };
        Arrays.sort(students);
        for (Student s : students) {
            System.out.println(s);
        }
    }
}`,
    explanation:
      "`Comparable<Student>` インターフェースの `compareTo()` メソッドを実装することで、`Arrays.sort()` でソート可能になります。降順にするには `other.score - this.score` または `Integer.compare(other.score, this.score)` とします。`toString()` をオーバーライドすると `System.out.println()` で表示される内容をカスタマイズできます。",
  },
  {
    type: "code_writing",
    id: "11-cw-4",
    description:
      "Strategyパターンをインターフェースで実装してください。SortStrategyインターフェースにsort(int[] arr)メソッドを定義し、BubbleSort（バブルソート実装）とSelectionSort（選択ソート実装）の2つの実装クラスを作成してください。Sorterクラスはコンストラクタで受け取ったSortStrategyを使ってソートを行います。",
    starterCode: `// SortStrategyインターフェースをここに定義

// BubbleSortとSelectionSortをここに定義

// Sorterクラスをここに定義

public class Main {
    public static void main(String[] args) {
        int[] arr1 = {5, 2, 8, 1, 9};
        Sorter sorter = new Sorter(new BubbleSort());
        sorter.executeSort(arr1);
        for (int n : arr1) System.out.print(n + " ");
        System.out.println();

        int[] arr2 = {3, 7, 4, 6, 1};
        sorter = new Sorter(new SelectionSort());
        sorter.executeSort(arr2);
        for (int n : arr2) System.out.print(n + " ");
    }
}`,
    expectedOutput: "1 2 5 8 9 \n1 3 4 6 7 ",
    keywords: ["interface", "implements", "strategy"],
    sampleAnswer: `interface SortStrategy {
    void sort(int[] arr);
}

class BubbleSort implements SortStrategy {
    @Override
    public void sort(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}

class SelectionSort implements SortStrategy {
    @Override
    public void sort(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            int temp = arr[minIdx];
            arr[minIdx] = arr[i];
            arr[i] = temp;
        }
    }
}

class Sorter {
    private SortStrategy strategy;

    Sorter(SortStrategy strategy) {
        this.strategy = strategy;
    }

    void executeSort(int[] arr) {
        strategy.sort(arr);
    }
}

public class Main {
    public static void main(String[] args) {
        int[] arr1 = {5, 2, 8, 1, 9};
        Sorter sorter = new Sorter(new BubbleSort());
        sorter.executeSort(arr1);
        for (int n : arr1) System.out.print(n + " ");
        System.out.println();

        int[] arr2 = {3, 7, 4, 6, 1};
        sorter = new Sorter(new SelectionSort());
        sorter.executeSort(arr2);
        for (int n : arr2) System.out.print(n + " ");
    }
}`,
    explanation:
      "Strategyパターンは、アルゴリズムをインターフェースで抽象化し、実行時に差し替え可能にするデザインパターンです。`Sorter` クラスは `SortStrategy` インターフェースに依存するだけで、具体的なソートアルゴリズムを知りません。新しいソートアルゴリズムを追加する場合、`SortStrategy` の新しい実装クラスを作るだけで対応できます。",
  },
  {
    type: "code_writing",
    id: "11-cw-5",
    description:
      "sealedインターフェースを使った図形の面積計算プログラムを作成してください。sealed interface Shapeにarea()メソッドを定義し、permits句でCircle（final）、Rectangle（final）、Triangle（non-sealed）を許可してください。各クラスに適切なフィールドとarea()メソッドを実装し、mainメソッドでそれぞれの面積を出力してください。",
    starterCode: `// sealed interface Shapeをここに定義
// Circle, Rectangle, Triangleをここに定義

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(5),
            new Rectangle(4, 6),
            new Triangle(3, 8)
        };
        for (Shape s : shapes) {
            System.out.printf("%.2f%n", s.area());
        }
    }
}`,
    expectedOutput: "78.54\n24.00\n12.00",
    keywords: ["sealed", "permits", "final", "non-sealed"],
    sampleAnswer: `sealed interface Shape permits Circle, Rectangle, Triangle {
    double area();
}

final class Circle implements Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}

final class Rectangle implements Shape {
    double width, height;
    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public double area() {
        return width * height;
    }
}

non-sealed class Triangle implements Shape {
    double base, height;
    Triangle(double base, double height) {
        this.base = base;
        this.height = height;
    }

    @Override
    public double area() {
        return 0.5 * base * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(5),
            new Rectangle(4, 6),
            new Triangle(3, 8)
        };
        for (Shape s : shapes) {
            System.out.printf("%.2f%n", s.area());
        }
    }
}`,
    explanation:
      "`sealed` インターフェースは実装可能なクラスを `permits` で制限します。`Circle` と `Rectangle` は `final` でこれ以上の継承を禁止し、`Triangle` は `non-sealed` で自由に継承可能です。`sealed` 型はswitch式のパターンマッチングと組み合わせると、コンパイラが網羅性をチェックしてくれるため、型安全なコードを書けます。",
  },
];
