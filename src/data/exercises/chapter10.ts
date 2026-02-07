import { Exercise } from "@/types/exercise";

export const chapter10Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "10-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Animal {\n    void sound() { System.out.println(\"...\"); }\n}\nclass Cat extends Animal {\n    void sound() { System.out.println(\"Meow\"); }\n    void purr() { System.out.println(\"Purr\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        a.sound();\n        a.purr();\n    }\n}\n```",
    options: [
      "Meow\\nPurr",
      "...\\nPurr",
      "Meow の後にコンパイルエラー",
      "コンパイルエラー（a.purr()が不正）",
    ],
    correctIndexes: [3],
    explanation:
      "変数 `a` の型は `Animal` であり、`Animal` クラスには `purr()` メソッドが定義されていません。コンパイラは変数の宣言型でメソッドの存在を確認するため、`a.purr()` はコンパイルエラーになります。`sound()` は `Animal` に定義されているのでコンパイルは通り、実行時には `Cat` の `sound()` が動的バインディングで呼ばれます。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-2",
    question:
      "アップキャストについて正しいものをすべて選びなさい。",
    options: [
      "アップキャストは暗黙的に行われる",
      "アップキャストにはキャスト演算子が必要である",
      "アップキャストによりサブクラス固有のメソッドが使えなくなる",
      "アップキャストは実行時にClassCastExceptionを発生させる可能性がある",
    ],
    correctIndexes: [0, 2],
    explanation:
      "アップキャスト（サブクラス → スーパークラスへの型変換）は暗黙的に行われ、キャスト演算子は不要です。アップキャストすると、宣言型がスーパークラスになるため、サブクラス固有のメソッドにはアクセスできなくなります。アップキャストは常に安全であり、`ClassCastException` は発生しません（`ClassCastException` はダウンキャストで発生し得ます）。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Base {\n    static void hello() { System.out.println(\"Base\"); }\n}\nclass Sub extends Base {\n    static void hello() { System.out.println(\"Sub\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Base b = new Sub();\n        b.hello();\n    }\n}\n```",
    options: ["Sub", "Base", "コンパイルエラー", "実行時エラー"],
    correctIndexes: [1],
    explanation:
      "`static` メソッドは動的バインディング（ポリモーフィズム）の対象外です。`static` メソッドはコンパイル時の型（宣言型）で解決されます。変数 `b` の宣言型は `Base` なので、`Base.hello()` が呼び出され `\"Base\"` が出力されます。これはメソッドハイディング（隠蔽）と呼ばれ、オーバーライドとは異なります。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-4",
    question:
      "次のコードの実行結果として正しいものはどれですか？\n```java\nclass Shape {}\nclass Circle extends Shape {}\nclass Square extends Shape {}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Circle();\n        if (s instanceof Circle) {\n            System.out.print(\"C \");\n        }\n        if (s instanceof Shape) {\n            System.out.print(\"S \");\n        }\n        if (s instanceof Square) {\n            System.out.print(\"Q \");\n        }\n    }\n}\n```",
    options: ["C", "C S", "C S Q", "S"],
    correctIndexes: [1],
    explanation:
      "`s` の実際の型は `Circle` です。`instanceof` は実際のオブジェクトの型をチェックします。`Circle` は `Circle` のインスタンスなので `true`、`Shape` のサブクラスなので `Shape` の `instanceof` も `true`、`Square` とは関係ないので `false` になります。したがって出力は `C S` です。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-5",
    question:
      "Java 16以降のパターンマッチングfor instanceofについて正しいものはどれですか？\n```java\nObject obj = \"Hello\";\nif (obj instanceof String s) {\n    System.out.println(s.length());\n}\n```",
    options: [
      "instanceofの後にパターン変数を定義でき、キャスト不要になる",
      "パターン変数sのスコープはifブロックの外にも及ぶ",
      "このコードはコンパイルエラーになる",
      "パターン変数sはfinalである",
    ],
    correctIndexes: [0],
    explanation:
      "Java 16で正式導入されたパターンマッチング for `instanceof` では、`instanceof` チェックと同時にパターン変数を定義できます。これにより明示的なキャストが不要になります。パターン変数 `s` のスコープは `instanceof` が `true` と確定できる範囲に限定されます。パターン変数は `final` ではなく、再代入可能です。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Parent {\n    int x = 10;\n    int getX() { return x; }\n}\nclass Child extends Parent {\n    int x = 20;\n    int getX() { return x; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Parent p = new Child();\n        System.out.println(p.x);\n        System.out.println(p.getX());\n    }\n}\n```",
    options: [
      "10\\n10",
      "20\\n20",
      "10\\n20",
      "20\\n10",
    ],
    correctIndexes: [2],
    explanation:
      "フィールドアクセスはコンパイル時の型（宣言型）で解決されるため、`p.x` は `Parent` の `x`（10）を参照します。一方、メソッド呼び出しは動的バインディングが適用されるため、`p.getX()` は実際の型 `Child` の `getX()`（20を返す）が呼ばれます。フィールドにはポリモーフィズムが適用されないことが重要なポイントです。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-7",
    question:
      "次のコードはコンパイルエラーになります。原因として正しいものはどれですか？\n```java\nclass Animal {\n    void eat() { System.out.println(\"eating\"); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println(\"woof\"); }\n}\nclass Cat extends Animal {\n    void meow() { System.out.println(\"meow\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog();\n        Cat cat = (Cat) dog;\n    }\n}\n```",
    options: [
      "DogからCatへのキャストは実行時にClassCastExceptionが発生する",
      "DogとCatは兄弟クラスであり、コンパイル時にキャスト不可と判断される",
      "キャスト演算子の構文が間違っている",
      "dogがnullのためエラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "コンパイラは `Dog` 型の変数を `Cat` 型にキャストできないことをコンパイル時に検出します。`Dog` と `Cat` は継承関係になく（兄弟クラス）、互いに変換不可能です。もし変数の宣言型が `Animal` であれば、コンパイラはチェックを通し、実行時に `ClassCastException` が発生する可能性がありますが、`Dog` から直接 `Cat` へのキャストはコンパイルエラーです。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Vehicle {\n    String type = \"Vehicle\";\n    String getType() { return type; }\n}\nclass Car extends Vehicle {\n    String type = \"Car\";\n    String getType() { return type; }\n}\nclass ElectricCar extends Car {\n    String type = \"EV\";\n    String getType() { return type; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Vehicle v = new ElectricCar();\n        System.out.println(v.type);\n        System.out.println(v.getType());\n        System.out.println(((Car)v).type);\n    }\n}\n```",
    options: [
      "Vehicle\\nEV\\nCar",
      "EV\\nEV\\nEV",
      "Vehicle\\nVehicle\\nCar",
      "Vehicle\\nEV\\nEV",
    ],
    correctIndexes: [0],
    explanation:
      "フィールドアクセスは宣言型で解決されます。`v.type` は `Vehicle` の `type`（\"Vehicle\"）です。メソッド呼び出しは動的バインディングされるので、`v.getType()` は `ElectricCar` の `getType()`（\"EV\"）です。`((Car)v).type` はキャスト後の宣言型 `Car` の `type`（\"Car\"）です。多段継承でもフィールドとメソッドの解決ルールは同じです。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-9",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass A {\n    void method() { System.out.print(\"A\"); }\n}\nclass B extends A {\n    void method() { System.out.print(\"B\"); }\n}\nclass C extends B {\n    void method() { System.out.print(\"C\"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        A obj = new C();\n        obj.method();\n        ((B)obj).method();\n        ((A)obj).method();\n    }\n}\n```",
    options: [
      "CBA",
      "CCC",
      "ABC",
      "CBB",
    ],
    correctIndexes: [1],
    explanation:
      "動的バインディングでは、キャスト演算子で宣言型を変更しても、呼び出されるメソッドは実際のオブジェクト型で決定されます。`obj` の実際の型は `C` なので、`obj.method()`、`((B)obj).method()`、`((A)obj).method()` のいずれも `C` の `method()` が呼ばれます。キャストはコンパイル時の型チェックに影響しますが、実行時のメソッド解決には影響しません。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-10",
    question:
      "次のコードについて正しいものはどれですか？\n```java\nclass Parent {\n    protected void show() { System.out.println(\"Parent\"); }\n}\nclass Child extends Parent {\n    @Override\n    void show() { System.out.println(\"Child\"); }\n}\n```",
    options: [
      "正常にコンパイルできる",
      "コンパイルエラー：オーバーライドでアクセス修飾子をより制限的にできない",
      "コンパイルエラー：@Overrideアノテーションが不正",
      "実行時エラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "オーバーライド時にアクセス修飾子をより制限的にすることはできません。親クラスの `show()` は `protected` ですが、子クラスでは何も指定しない（パッケージプライベート）になっています。パッケージプライベートは `protected` より制限的なため、コンパイルエラーになります。オーバーライド時は同じかより広いアクセス修飾子（`protected` → `public` など）を使う必要があります。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-11",
    question:
      "次のコードについて、nullのinstanceof判定の結果として正しいものはどれですか？\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Object obj = null;\n        System.out.println(obj instanceof Object);\n        System.out.println(obj instanceof String);\n        System.out.println(null instanceof Object);\n    }\n}\n```",
    options: [
      "true\\ntrue\\ntrue",
      "false\\nfalse\\nfalse",
      "NullPointerExceptionが発生する",
      "false\\nfalse\\ntrue",
    ],
    correctIndexes: [1],
    explanation:
      "`instanceof` 演算子は左辺が `null` の場合、常に `false` を返します。`NullPointerException` は発生しません。これは `null` がどのクラスのインスタンスでもないためです。`null` チェックを `instanceof` で安全に行えるのはこの性質のためです。`if (obj instanceof String s)` のようなパターンマッチングでも `null` の場合は `false` になります。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-12",
    question:
      "共変戻り値型（Covariant Return Type）について正しいものはどれですか？\n```java\nclass Animal {\n    Animal create() { return new Animal(); }\n}\nclass Dog extends Animal {\n    @Override\n    Dog create() { return new Dog(); }\n}\n```",
    options: [
      "このコードはコンパイルエラーになる",
      "オーバーライドで戻り値型をサブクラス型にできる（共変戻り値型）",
      "戻り値型はオーバーライド時に常に同一でなければならない",
      "共変戻り値型はJava 1.4以前からサポートされている",
    ],
    correctIndexes: [1],
    explanation:
      "Java 5以降、オーバーライド時に戻り値型を元のメソッドの戻り値型のサブクラスに変更できます。これを共変戻り値型（Covariant Return Type）と呼びます。`Dog` クラスの `create()` は `Animal` ではなく `Dog` を返すことができ、これは正当なオーバーライドです。キャストなしでサブクラス固有の型を返せるため、クライアントコードが簡潔になります。",
  },
  {
    type: "multiple_choice",
    id: "10-mc-13",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Base {\n    Base() { print(); }\n    void print() { System.out.println(\"Base: 0\"); }\n}\nclass Derived extends Base {\n    int x = 10;\n    void print() { System.out.println(\"Derived: \" + x); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        new Derived();\n    }\n}\n```",
    options: [
      "Base: 0",
      "Derived: 10",
      "Derived: 0",
      "コンパイルエラー",
    ],
    correctIndexes: [2],
    explanation:
      "コンストラクタの実行順序がポイントです。`new Derived()` を呼ぶと、まず `Base` のコンストラクタが実行されます。`Base()` 内の `print()` は動的バインディングにより `Derived` の `print()` が呼ばれますが、この時点ではまだ `Derived` のフィールド初期化（`x = 10`）は行われていません。`int` のデフォルト値は `0` なので、`\"Derived: 0\"` が出力されます。コンストラクタからオーバーライド可能なメソッドを呼ぶのは危険なパターンです。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-1",
    description:
      "ダウンキャストを安全に行うコードを完成させてください。instanceofでチェックしてからキャストします。",
    code: `Animal animal = getAnimal();
if (animal ____ Dog) {
    Dog dog = (____) animal;
    dog.fetch();
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["instanceof"] },
      { id: "b2", acceptedAnswers: ["Dog"] },
    ],
    explanation:
      "`instanceof` 演算子でオブジェクトの実際の型を確認してからダウンキャストすることで、`ClassCastException` を防ぐことができます。`instanceof` を使わずにダウンキャストすると、実際の型が異なる場合に実行時例外が発生します。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-2",
    description:
      "ポリモーフィズムを利用したメソッド呼び出しのコードを完成させてください。配列に異なるサブクラスのインスタンスを格納し、共通メソッドを呼び出します。",
    code: `class Shape {
    double area() { return 0; }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Rect extends Shape {
    double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}
public class Main {
    public static void main(String[] args) {
        ____[] shapes = { new Circle(5), new Rect(3, 4) };
        for (____ s : shapes) {
            System.out.println(s.area());
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Shape"] },
      { id: "b2", acceptedAnswers: ["Shape"] },
    ],
    explanation:
      "ポリモーフィズムにより、`Shape` 型の配列に `Circle` や `Rect` のインスタンスを格納できます。ループ内で `s.area()` を呼び出すと、各オブジェクトの実際の型に応じた `area()` メソッドが動的バインディングで呼び出されます。これにより、型ごとに異なる処理を統一的なインターフェースで扱うことができます。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-3",
    description:
      "Java 16以降のパターンマッチング for instanceofを使い、キャスト不要のコードを完成させてください。",
    code: `Object obj = "Hello, World!";
if (obj instanceof ____ ____) {
    System.out.println(str.toUpperCase());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["String"] },
      { id: "b2", acceptedAnswers: ["str"] },
    ],
    explanation:
      "パターンマッチング for `instanceof` を使うと、`obj instanceof String str` のように型チェックと変数宣言を同時に行えます。マッチした場合、パターン変数 `str` は `String` 型として使えるため、明示的なキャスト `(String) obj` が不要になります。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-4",
    description:
      "オーバーライドのルールに従って、サブクラスのメソッドを完成させてください。親クラスのメソッドを呼び出してから追加処理を行います。",
    code: `class Logger {
    void log(String msg) {
        System.out.println("[LOG] " + msg);
    }
}
class TimestampLogger extends Logger {
    @Override
    void log(String msg) {
        System.out.print("[" + System.currentTimeMillis() + "] ");
        ____.log(msg);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["super"] },
    ],
    explanation:
      "`super` キーワードを使うと、オーバーライドしたメソッド内から親クラスの同名メソッドを呼び出すことができます。`super.log(msg)` は `Logger` クラスの `log()` メソッドを呼び出します。これにより、親クラスの処理を再利用しながら、追加機能を実装できます。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-5",
    description:
      "ClassCastExceptionが発生しないように、安全なダウンキャストを行うコードを完成させてください。getClass()を使ってクラスを正確に判定します。",
    code: `Object obj = "Hello";
if (obj.____() == String.____) {
    String s = (String) obj;
    System.out.println(s.length());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getClass"] },
      { id: "b2", acceptedAnswers: ["class"] },
    ],
    explanation:
      "`getClass()` メソッドはオブジェクトの正確なランタイムクラスを返します。`String.class` はクラスリテラルです。`getClass() == String.class` は `instanceof` と異なり、サブクラスを含まず正確な型一致のみを判定します。`instanceof` はサブクラスでも `true` を返しますが、`getClass()` による比較は厳密な型チェックが必要な場合に使用されます。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-6",
    description:
      "メソッドのオーバーライドで、戻り値型をサブクラス型に変更する共変戻り値型のコードを完成させてください。",
    code: `class Animal {
    Animal getInstance() {
        return new Animal();
    }
}
class Cat extends Animal {
    ____
    ____ getInstance() {
        return new Cat();
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["@Override"] },
      { id: "b2", acceptedAnswers: ["Cat"] },
    ],
    explanation:
      "共変戻り値型により、オーバーライド時に戻り値型を元の型のサブクラス型に変更できます。`Animal` の `getInstance()` が `Animal` を返すのに対し、`Cat` の `getInstance()` は `Cat` を返すことができます。`@Override` アノテーションで正しいオーバーライドであることをコンパイラに確認させます。",
  },
  {
    type: "fill_in_blank",
    id: "10-fb-7",
    description:
      "ポリモーフィズムを使ったメソッド引数のコードを完成させてください。異なるサブクラスを同じメソッドで処理します。",
    code: `class Printer {
    String name;
    Printer(String name) { this.name = name; }
    String getInfo() { return "Printer: " + name; }
}
class LaserPrinter extends Printer {
    LaserPrinter(String name) { super(name); }
    String getInfo() { return "Laser: " + name; }
}
class InkjetPrinter extends Printer {
    InkjetPrinter(String name) { super(name); }
    String getInfo() { return "Inkjet: " + name; }
}
public class Main {
    static void printInfo(____ p) {
        System.out.println(p.____());
    }
    public static void main(String[] args) {
        printInfo(new LaserPrinter("LP-100"));
        printInfo(new InkjetPrinter("IJ-200"));
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Printer"] },
      { id: "b2", acceptedAnswers: ["getInfo"] },
    ],
    explanation:
      "メソッドの引数にスーパークラス型を使用すると、そのサブクラスのインスタンスも受け取れます。`printInfo(Printer p)` は `LaserPrinter` や `InkjetPrinter` のインスタンスを受け取り、動的バインディングにより各サブクラスの `getInfo()` が呼ばれます。これはポリモーフィズムの実践的な活用例です。",
  },
  {
    type: "code_writing",
    id: "10-cw-1",
    description:
      "ポリモーフィズムを利用した動物の鳴き声プログラムを作成してください。Animalクラスにsound()メソッドを定義し、Dog（\"Woof\"）、Cat（\"Meow\"）、Bird（\"Tweet\"）の各サブクラスでオーバーライドしてください。mainメソッドではAnimal型の配列を使ってすべての動物の鳴き声を出力してください。",
    starterCode: `// Animalクラスとサブクラスを定義してください

public class Main {
    public static void main(String[] args) {
        // Animal型の配列を作成し、各動物の鳴き声を出力
    }
}`,
    expectedOutput: "Woof\nMeow\nTweet",
    keywords: ["extends", "@Override", "Animal[]"],
    sampleAnswer: `class Animal {
    void sound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

class Bird extends Animal {
    @Override
    void sound() {
        System.out.println("Tweet");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Bird() };
        for (Animal a : animals) {
            a.sound();
        }
    }
}`,
    explanation:
      "ポリモーフィズムの基本的な活用例です。`Animal` 型の配列に各サブクラスのインスタンスを格納し、`sound()` メソッドを呼び出すと、各オブジェクトの実際の型に応じたメソッドが呼び出されます（動的バインディング）。新しい動物を追加しても、ループのコードを変更する必要がありません。",
  },
  {
    type: "code_writing",
    id: "10-cw-2",
    description:
      "instanceofとダウンキャストを使って、Object型のリストから特定の型の要素だけを処理するメソッドを作成してください。printStringsメソッドはObject配列を受け取り、String型の要素だけを大文字にして出力します。",
    starterCode: `public class Main {
    // printStringsメソッドをここに作成してください

    public static void main(String[] args) {
        Object[] items = { "hello", 42, "world", 3.14, "java" };
        printStrings(items);
    }
}`,
    expectedOutput: "HELLO\nWORLD\nJAVA",
    keywords: ["instanceof", "String", "toUpperCase"],
    sampleAnswer: `public class Main {
    static void printStrings(Object[] items) {
        for (Object item : items) {
            if (item instanceof String s) {
                System.out.println(s.toUpperCase());
            }
        }
    }

    public static void main(String[] args) {
        Object[] items = { "hello", 42, "world", 3.14, "java" };
        printStrings(items);
    }
}`,
    explanation:
      "`instanceof` を使って `Object` 型の要素が `String` かどうかを判定します。Java 16以降のパターンマッチングを使えば `if (item instanceof String s)` と書くだけで型チェックとキャストを同時に行えます。従来の方法では `if (item instanceof String)` のチェック後に `String s = (String) item;` と明示的にキャストする必要がありました。",
  },
  {
    type: "code_writing",
    id: "10-cw-3",
    description:
      "支払い処理のポリモーフィズムを実装してください。Paymentクラス（抽象的な基底クラスとして）にpay(int amount)メソッドを定義し、CreditCard（\"クレジットカードで{amount}円支払い\"）、BankTransfer（\"銀行振込で{amount}円支払い\"）、EMoney（\"電子マネーで{amount}円支払い\"）の各サブクラスでオーバーライドしてください。さらに、processPayment(Payment p, int amount)メソッドで支払い処理を共通化してください。",
    starterCode: `// Paymentクラスとサブクラスを定義してください

public class Main {
    static void processPayment(Payment p, int amount) {
        // 支払い処理
    }

    public static void main(String[] args) {
        processPayment(new CreditCard(), 5000);
        processPayment(new BankTransfer(), 30000);
        processPayment(new EMoney(), 800);
    }
}`,
    expectedOutput: "クレジットカードで5000円支払い\n銀行振込で30000円支払い\n電子マネーで800円支払い",
    keywords: ["extends", "@Override", "Payment"],
    sampleAnswer: `class Payment {
    void pay(int amount) {
        System.out.println(amount + "円支払い");
    }
}

class CreditCard extends Payment {
    @Override
    void pay(int amount) {
        System.out.println("クレジットカードで" + amount + "円支払い");
    }
}

class BankTransfer extends Payment {
    @Override
    void pay(int amount) {
        System.out.println("銀行振込で" + amount + "円支払い");
    }
}

class EMoney extends Payment {
    @Override
    void pay(int amount) {
        System.out.println("電子マネーで" + amount + "円支払い");
    }
}

public class Main {
    static void processPayment(Payment p, int amount) {
        p.pay(amount);
    }

    public static void main(String[] args) {
        processPayment(new CreditCard(), 5000);
        processPayment(new BankTransfer(), 30000);
        processPayment(new EMoney(), 800);
    }
}`,
    explanation:
      "ポリモーフィズムにより、`processPayment` メソッドは具体的な支払い方法を知る必要がありません。`Payment` 型の引数を受け取り、`pay()` を呼ぶだけで、実際の型に応じた処理が実行されます。新しい支払い方法を追加しても `processPayment` メソッドの変更は不要です。これはOpen/Closed原則（拡張に開いて修正に閉じている）の実践例です。",
  },
  {
    type: "code_writing",
    id: "10-cw-4",
    description:
      "instanceof演算子とダウンキャストを使って、図形の種類に応じた処理を行うプログラムを作成してください。Shape基底クラス、Circle（radiusフィールド）、Rectangle（width, heightフィールド）を定義し、describeShape(Shape s)メソッドで各図形の情報を出力してください。Circleの場合は「円: 半径={radius}」、Rectangleの場合は「長方形: {width}x{height}」、それ以外は「不明な図形」と出力してください。",
    starterCode: `// Shape, Circle, Rectangleクラスを定義してください

public class Main {
    // describeShapeメソッドをここに定義

    public static void main(String[] args) {
        Shape[] shapes = { new Circle(5), new Rectangle(3, 7), new Shape() };
        for (Shape s : shapes) {
            describeShape(s);
        }
    }
}`,
    expectedOutput: "円: 半径=5.0\n長方形: 3.0x7.0\n不明な図形",
    keywords: ["instanceof", "extends", "getClass"],
    sampleAnswer: `class Shape {}

class Circle extends Shape {
    double radius;
    Circle(double radius) { this.radius = radius; }
}

class Rectangle extends Shape {
    double width, height;
    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
}

public class Main {
    static void describeShape(Shape s) {
        if (s instanceof Circle c) {
            System.out.println("円: 半径=" + c.radius);
        } else if (s instanceof Rectangle r) {
            System.out.println("長方形: " + r.width + "x" + r.height);
        } else {
            System.out.println("不明な図形");
        }
    }

    public static void main(String[] args) {
        Shape[] shapes = { new Circle(5), new Rectangle(3, 7), new Shape() };
        for (Shape s : shapes) {
            describeShape(s);
        }
    }
}`,
    explanation:
      "`instanceof` とパターンマッチングを使って型に応じた処理を分岐しています。`instanceof Circle c` で型チェックとダウンキャストを同時に行い、`c.radius` でサブクラス固有のフィールドにアクセスしています。ただし、この方式は型が増えると `if-else` が長くなるため、可能であればポリモーフィズム（各クラスに `describe()` メソッドを持たせる）を使う方が保守性に優れています。",
  },
  {
    type: "code_writing",
    id: "10-cw-5",
    description:
      "メソッドのオーバーライドルールを確認するプログラムを作成してください。EmployeeクラスにgetBonus(double salary)メソッド（salary * 0.1を返す）を定義し、Managerクラスで共変戻り値型は使わずにオーバーライドして（salary * 0.2を返す）ください。さらに、EmployeeクラスにfinalメソッドgetId()（\"EMP-001\"を返す）を定義し、Managerでオーバーライドできないことをコメントで示してください。",
    starterCode: `// EmployeeクラスとManagerクラスを定義してください

public class Main {
    public static void main(String[] args) {
        Employee emp = new Employee();
        Employee mgr = new Manager();
        System.out.println("Employee bonus: " + emp.getBonus(50000));
        System.out.println("Manager bonus: " + mgr.getBonus(50000));
        System.out.println("Manager ID: " + mgr.getId());
    }
}`,
    expectedOutput: "Employee bonus: 5000.0\nManager bonus: 10000.0\nManager ID: EMP-001",
    keywords: ["extends", "@Override", "final"],
    sampleAnswer: `class Employee {
    double getBonus(double salary) {
        return salary * 0.1;
    }

    final String getId() {
        return "EMP-001";
    }
}

class Manager extends Employee {
    @Override
    double getBonus(double salary) {
        return salary * 0.2;
    }

    // getId()はfinalメソッドのためオーバーライドできない
    // @Override
    // String getId() { return "MGR-001"; } // コンパイルエラー
}

public class Main {
    public static void main(String[] args) {
        Employee emp = new Employee();
        Employee mgr = new Manager();
        System.out.println("Employee bonus: " + emp.getBonus(50000));
        System.out.println("Manager bonus: " + mgr.getBonus(50000));
        System.out.println("Manager ID: " + mgr.getId());
    }
}`,
    explanation:
      "`final` メソッドはサブクラスでオーバーライドできません。`getId()` に `final` をつけることで、すべてのサブクラスで同じ実装が保証されます。一方、`getBonus()` は `final` ではないので `Manager` でオーバーライドでき、動的バインディングにより `mgr.getBonus()` は `Manager` の実装が呼ばれます。`final` はセキュリティや設計上の意図を明確にするために使用します。",
  },
];
