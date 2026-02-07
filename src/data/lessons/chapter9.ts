import { Chapter } from "@/types/lesson";

export const chapter9: Chapter = {
  id: 9,
  title: "継承",
  phase: 2,
  description: "クラスの継承、superキーワード、メソッドオーバーライド、Objectクラスの理解",
  sections: [
    {
      id: "9-1",
      title: "継承の基本（extends）",
      content: `## 継承の基本（extends）

継承（Inheritance）はオブジェクト指向プログラミングの三大要素の一つであり、既存のクラスの機能を引き継いで新しいクラスを定義する仕組みです。
Javaでは \`extends\` キーワードを使ってクラスの継承を行います。

### 継承の基本構文

\`\`\`java
// 親クラス（スーパークラス）
public class Animal {
    String name;
    int age;

    public void eat() {
        System.out.println(name + "が食事をしています");
    }

    public void sleep() {
        System.out.println(name + "が眠っています");
    }
}

// 子クラス（サブクラス）
public class Dog extends Animal {
    String breed;

    public void bark() {
        System.out.println(name + "がワンワンと吠えています");
    }
}
\`\`\`

### 継承により引き継がれるもの

子クラスは親クラスから以下のメンバーを引き継ぎます。

- **publicメンバー**: フィールドとメソッドの両方
- **protectedメンバー**: フィールドとメソッドの両方
- **パッケージプライベートメンバー**: 同一パッケージ内であれば引き継がれる

ただし、以下は引き継がれません。

- **privateメンバー**: 直接アクセスはできない（ただしgetter/setterを通じてアクセス可能）
- **コンストラクタ**: 継承されないが、\`super()\` で呼び出すことは可能

\`\`\`java
public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.name = "ポチ";       // Animalから継承したフィールド
        dog.age = 3;             // Animalから継承したフィールド
        dog.breed = "柴犬";      // Dog独自のフィールド

        dog.eat();   // Animalから継承したメソッド → "ポチが食事をしています"
        dog.sleep(); // Animalから継承したメソッド → "ポチが眠っています"
        dog.bark();  // Dog独自のメソッド → "ポチがワンワンと吠えています"
    }
}
\`\`\`

### 継承の用語

| 用語 | 別名 | 説明 |
|:---|:---|:---|
| 親クラス | スーパークラス、基底クラス | 継承元のクラス |
| 子クラス | サブクラス、派生クラス | 継承先のクラス |

### is-a 関係

継承は「is-a」関係（〜は〜の一種である）を表現します。設計上、この関係が成り立つときのみ継承を使うべきです。

\`\`\`java
// Dog is an Animal（犬は動物の一種である）→ 正しい継承関係
class Dog extends Animal { }

// Car is an Engine（車はエンジンの一種である）→ 不適切な継承
// この場合はコンポジション（has-a関係）を使うべき
class Car extends Engine { } // 設計として不適切
\`\`\`

認定試験では、継承によって何が引き継がれ何が引き継がれないか、特にprivateメンバーとコンストラクタの扱いが頻出します。`,
    },
    {
      id: "9-2",
      title: "superキーワード",
      content: `## superキーワード

\`super\` キーワードは、子クラスから親クラスのメンバー（フィールド、メソッド、コンストラクタ）にアクセスするために使用します。
\`this\` が現在のインスタンスを参照するのに対し、\`super\` は親クラスの部分を参照します。

### 親クラスのコンストラクタ呼び出し

子クラスのコンストラクタからは、\`super()\` を使って親クラスのコンストラクタを明示的に呼び出すことができます。

\`\`\`java
public class Animal {
    String name;
    int age;

    public Animal() {
        System.out.println("Animalのデフォルトコンストラクタ");
    }

    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
        System.out.println("Animalの引数付きコンストラクタ");
    }
}

public class Dog extends Animal {
    String breed;

    public Dog(String name, int age, String breed) {
        super(name, age);  // 親クラスの引数付きコンストラクタを呼び出す
        this.breed = breed;
        System.out.println("Dogのコンストラクタ");
    }
}
\`\`\`

\`\`\`java
Dog dog = new Dog("ポチ", 3, "柴犬");
// 出力:
// Animalの引数付きコンストラクタ
// Dogのコンストラクタ
\`\`\`

### super() の重要なルール

\`super()\` にはいくつかの厳密なルールがあります。

\`\`\`java
public class Cat extends Animal {
    // ルール1: super()はコンストラクタの最初の文でなければならない
    public Cat(String name) {
        super(name, 0);       // OK: 最初の文
        System.out.println("Catのコンストラクタ");
    }

    // ルール2: super()とthis()は同時に使えない
    public Cat() {
        // super();  // this()と同時には使えない
        this("名無し");  // 別のコンストラクタを呼び出す
    }
}
\`\`\`

\`\`\`java
public class BadExample extends Animal {
    public BadExample() {
        System.out.println("これは先に書けない");
        // super();  // コンパイルエラー！最初の文でなければならない
    }
}
\`\`\`

### 暗黙の super() 呼び出し

子クラスのコンストラクタで \`super()\` も \`this()\` も明示的に呼び出さない場合、コンパイラが自動的に引数なしの \`super()\` を挿入します。

\`\`\`java
public class Parent {
    public Parent() {
        System.out.println("Parentコンストラクタ");
    }
}

public class Child extends Parent {
    public Child() {
        // ここにコンパイラが自動的に super(); を挿入する
        System.out.println("Childコンストラクタ");
    }
}
\`\`\`

\`\`\`java
// 親クラスに引数なしコンストラクタがない場合はコンパイルエラーになる
public class Parent {
    public Parent(String name) {  // 引数なしコンストラクタは自動生成されない
        this.name = name;
    }
}

public class Child extends Parent {
    public Child() {
        // コンパイルエラー！Parent()が存在しない
        // 明示的に super("デフォルト名"); などを呼び出す必要がある
    }
}
\`\`\`

### 親クラスのメソッド・フィールドへのアクセス

\`\`\`java
public class Animal {
    String name = "動物";

    public void display() {
        System.out.println("Animal: " + name);
    }
}

public class Dog extends Animal {
    String name = "犬";  // 親クラスのフィールドを隠蔽（シャドウイング）

    public void display() {
        System.out.println("Dog: " + name);          // "犬"
        System.out.println("親: " + super.name);      // "動物"
    }

    public void callParentMethod() {
        super.display();  // 親クラスのdisplay()を呼び出す
    }
}
\`\`\`

認定試験では、\`super()\` の呼び出し位置（最初の文であること）や、暗黙の \`super()\` 挿入に関する問題がよく出題されます。`,
    },
    {
      id: "9-3",
      title: "メソッドオーバーライド",
      content: `## メソッドオーバーライド

メソッドオーバーライド（Override）とは、親クラスで定義されたメソッドを子クラスで再定義（上書き）することです。
これにより、同じメソッド名で子クラス固有の振る舞いを実装できます。

### オーバーライドの基本

\`\`\`java
public class Animal {
    public void makeSound() {
        System.out.println("...");
    }

    public String getDescription() {
        return "動物です";
    }
}

public class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("ワンワン！");
    }

    @Override
    public String getDescription() {
        return "犬です";
    }
}

public class Cat extends Animal {
    @Override
    public void makeSound() {
        System.out.println("ニャー！");
    }

    @Override
    public String getDescription() {
        return "猫です";
    }
}
\`\`\`

### @Override アノテーション

\`@Override\` アノテーションは省略可能ですが、使用することが強く推奨されます。

\`\`\`java
public class Dog extends Animal {
    // @Override を付けることで、正しくオーバーライドされているかコンパイラがチェックする
    @Override
    public void makeSound() {
        System.out.println("ワンワン！");
    }

    // メソッド名をタイプミスした場合
    // @Override
    // public void makeSoound() {  // コンパイルエラー！親クラスに該当メソッドがない
    //     System.out.println("ワンワン！");
    // }
}
\`\`\`

### オーバーライドの条件

オーバーライドが成立するためには、以下の条件を満たす必要があります。

| 条件 | 説明 |
|:---|:---|
| メソッド名 | 親クラスと完全に同じ |
| 引数リスト | 親クラスと完全に同じ（型、個数、順序） |
| 戻り値の型 | 同じか、共変戻り値型（サブタイプ）である |
| アクセス修飾子 | 同じか、より広いアクセス権 |
| 例外 | 同じか、より狭い範囲の例外のみ |

\`\`\`java
public class Parent {
    protected Number calculate(int x) throws Exception {
        return x * 2;
    }
}

public class Child extends Parent {
    // OK: アクセス修飾子を広く、戻り値型をサブタイプに、例外を狭く
    @Override
    public Integer calculate(int x) throws RuntimeException {
        return x * 3;
    }
}
\`\`\`

### 共変戻り値型（Covariant Return Type）

Java 5以降、オーバーライドするメソッドの戻り値型は親クラスの戻り値型のサブタイプにすることができます。

\`\`\`java
public class AnimalFactory {
    public Animal create() {
        return new Animal();
    }
}

public class DogFactory extends AnimalFactory {
    @Override
    public Dog create() {  // Animal の代わりに Dog（サブタイプ）を返せる
        return new Dog();
    }
}
\`\`\`

### オーバーライドできないケース

\`\`\`java
public class Parent {
    // staticメソッドはオーバーライドできない（隠蔽される）
    public static void staticMethod() {
        System.out.println("Parent static");
    }

    // finalメソッドはオーバーライドできない
    public final void finalMethod() {
        System.out.println("Parent final");
    }

    // privateメソッドはオーバーライドできない（そもそも継承されない）
    private void privateMethod() {
        System.out.println("Parent private");
    }
}

public class Child extends Parent {
    // これはオーバーライドではなく「隠蔽（hiding）」
    public static void staticMethod() {
        System.out.println("Child static");
    }

    // コンパイルエラー！finalメソッドはオーバーライドできない
    // @Override
    // public void finalMethod() { }

    // これはオーバーライドではなく「新規定義」（親のprivateメソッドとは無関係）
    public void privateMethod() {
        System.out.println("Child's own method");
    }
}
\`\`\`

### オーバーライドとオーバーロードの違い

\`\`\`java
public class Parent {
    public void display(String msg) {
        System.out.println("Parent: " + msg);
    }
}

public class Child extends Parent {
    // オーバーライド: 同じ引数リスト
    @Override
    public void display(String msg) {
        System.out.println("Child: " + msg);
    }

    // オーバーロード: 異なる引数リスト
    public void display(String msg, int count) {
        for (int i = 0; i < count; i++) {
            System.out.println("Child: " + msg);
        }
    }
}
\`\`\`

認定試験では、オーバーライドの条件（特にアクセス修飾子と戻り値型の規則）、\`static\`/\`final\`/\`private\` メソッドとの関係が頻出です。`,
    },
    {
      id: "9-4",
      title: "Objectクラス",
      content: `## Objectクラス

\`java.lang.Object\` クラスは、Javaにおけるすべてのクラスの最上位の親クラス（ルートクラス）です。
すべてのクラスは明示的に \`extends\` を指定しなくても、暗黙的に \`Object\` クラスを継承しています。

### 暗黙の継承

\`\`\`java
// 以下の2つは同じ意味
public class MyClass { }
public class MyClass extends Object { }

// 継承チェーン: Dog → Animal → Object
public class Animal { }
public class Dog extends Animal { }
\`\`\`

### Objectクラスの主要メソッド

| メソッド | 説明 |
|:---|:---|
| \`toString()\` | オブジェクトの文字列表現を返す |
| \`equals(Object obj)\` | オブジェクトの等価性を判定する |
| \`hashCode()\` | オブジェクトのハッシュ値を返す |
| \`getClass()\` | オブジェクトの実行時クラスを返す |
| \`clone()\` | オブジェクトのコピーを生成する |
| \`finalize()\` | GC前に呼ばれる（非推奨） |

### toString() メソッド

\`\`\`java
public class Student {
    String name;
    int score;

    public Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    // toString() をオーバーライドしない場合
    // → "Student@1a2b3c" のような文字列（クラス名@ハッシュコード）が返される
}

public class StudentWithToString {
    String name;
    int score;

    public StudentWithToString(String name, int score) {
        this.name = name;
        this.score = score;
    }

    @Override
    public String toString() {
        return "Student{name='" + name + "', score=" + score + "}";
    }
}
\`\`\`

\`\`\`java
Student s1 = new Student("太郎", 85);
System.out.println(s1);  // Student@1a2b3c4d（デフォルト）

StudentWithToString s2 = new StudentWithToString("太郎", 85);
System.out.println(s2);  // Student{name='太郎', score=85}（オーバーライド後）
\`\`\`

### equals() メソッド

\`\`\`java
public class Point {
    int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // デフォルトのequals()は == と同じ（参照の比較）
    // 論理的等価性を実現するにはオーバーライドが必要

    @Override
    public boolean equals(Object obj) {
        // 同一オブジェクトならtrue
        if (this == obj) return true;
        // nullチェックと型チェック
        if (obj == null || getClass() != obj.getClass()) return false;
        // フィールドの比較
        Point other = (Point) obj;
        return this.x == other.x && this.y == other.y;
    }

    @Override
    public int hashCode() {
        // equals()をオーバーライドしたらhashCode()も必ずオーバーライドする
        return 31 * x + y;
    }
}
\`\`\`

\`\`\`java
Point p1 = new Point(3, 5);
Point p2 = new Point(3, 5);
Point p3 = p1;

System.out.println(p1 == p2);       // false（異なるオブジェクト）
System.out.println(p1.equals(p2));   // true（同じ座標値）
System.out.println(p1 == p3);        // true（同じ参照）
System.out.println(p1.equals(p3));   // true
\`\`\`

### equals() のcontract（規約）

\`equals()\` メソッドは以下の規約を満たす必要があります。

- **反射性**: \`x.equals(x)\` は常に \`true\`
- **対称性**: \`x.equals(y)\` が \`true\` なら \`y.equals(x)\` も \`true\`
- **推移性**: \`x.equals(y)\` と \`y.equals(z)\` が \`true\` なら \`x.equals(z)\` も \`true\`
- **一貫性**: 同じオブジェクトに対して何度呼んでも結果は同じ
- **非null**: \`x.equals(null)\` は常に \`false\`

### getClass() メソッド

\`\`\`java
Animal animal = new Dog();
System.out.println(animal.getClass());            // class Dog
System.out.println(animal.getClass().getName());   // Dog
System.out.println(animal.getClass() == Dog.class); // true
\`\`\`

認定試験では、\`toString()\`、\`equals()\`、\`hashCode()\` のオーバーライドに関する問題が頻出です。
特に \`equals()\` と \`hashCode()\` の関係（equals が true なら hashCode も同じ値を返す必要がある）は重要なポイントです。`,
    },
    {
      id: "9-5",
      title: "継承の制約とfinal",
      content: `## 継承の制約とfinal

Javaの継承にはいくつかの重要な制約があります。これらの制約を理解することは、正しいクラス設計と認定試験対策の両方に不可欠です。

### 単一継承

Javaでは**クラスの多重継承は許可されていません**。1つのクラスが直接継承できる親クラスは1つだけです。

\`\`\`java
public class Animal { }
public class Pet { }

// コンパイルエラー！Javaではクラスの多重継承はできない
// public class Dog extends Animal, Pet { }

// 代替手段: インターフェースを使う
public interface Petable { }
public class Dog extends Animal implements Petable { }
\`\`\`

### 継承の連鎖

多重継承はできませんが、継承を連鎖させること（多段継承）は可能です。

\`\`\`java
public class Animal { }
public class Mammal extends Animal { }
public class Dog extends Mammal { }

// 継承チェーン: Dog → Mammal → Animal → Object
\`\`\`

### final クラス

\`final\` キーワードを付けたクラスは継承できません。

\`\`\`java
public final class ImmutablePoint {
    private final int x;
    private final int y;

    public ImmutablePoint(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() { return x; }
    public int getY() { return y; }
}

// コンパイルエラー！finalクラスは継承できない
// public class ExtendedPoint extends ImmutablePoint { }
\`\`\`

Javaの標準ライブラリにもfinalクラスがあります。

\`\`\`java
// これらはすべてfinalクラス
// String, Integer, Long, Double, Boolean, Math, System ...

// 以下はコンパイルエラー
// public class MyString extends String { }
\`\`\`

### final メソッド

\`final\` メソッドはサブクラスでオーバーライドできません。

\`\`\`java
public class Base {
    // このメソッドはオーバーライド不可
    public final void criticalOperation() {
        System.out.println("変更不可の重要な処理");
    }

    // このメソッドはオーバーライド可能
    public void normalOperation() {
        System.out.println("通常の処理");
    }
}

public class Derived extends Base {
    // コンパイルエラー！finalメソッドはオーバーライドできない
    // @Override
    // public void criticalOperation() { }

    @Override
    public void normalOperation() {
        System.out.println("カスタマイズされた処理");
    }
}
\`\`\`

### final 変数（定数）

\`final\` フィールドは一度初期化されると変更できません。

\`\`\`java
public class Configuration {
    // 定数（static final）
    public static final double PI = 3.14159265358979;
    public static final String APP_NAME = "MyApp";

    // インスタンスごとのfinalフィールド
    private final String id;

    public Configuration(String id) {
        this.id = id;  // コンストラクタで初期化可能
    }

    public void updateId() {
        // this.id = "new";  // コンパイルエラー！finalフィールドは再代入不可
    }
}
\`\`\`

### final と参照型

\`final\` 変数が参照型の場合、参照先の変更は禁止されますが、参照先のオブジェクトの内容変更は可能です。

\`\`\`java
public class FinalReferenceDemo {
    public static void main(String[] args) {
        final int[] numbers = {1, 2, 3};

        // 参照先の変更はコンパイルエラー
        // numbers = new int[]{4, 5, 6};

        // 参照先オブジェクトの内容変更はOK
        numbers[0] = 100;  // OK!
        System.out.println(numbers[0]);  // 100

        final StringBuilder sb = new StringBuilder("Hello");
        // sb = new StringBuilder("World");  // コンパイルエラー
        sb.append(" World");  // OK! 内容の変更は可能
        System.out.println(sb);  // Hello World
    }
}
\`\`\`

### コンストラクタの継承に関する制約

\`\`\`java
public class Parent {
    private int value;

    // 引数付きコンストラクタのみ定義
    public Parent(int value) {
        this.value = value;
    }
}

public class Child extends Parent {
    // コンパイルエラー！Parent() が存在しないため暗黙の super() が失敗する
    // public Child() { }

    // 正しい実装: 明示的に super(value) を呼ぶ
    public Child(int value) {
        super(value);
    }
}
\`\`\`

### まとめ表

| finalの対象 | 効果 |
|:---|:---|
| \`final class\` | 継承できない |
| \`final method\` | オーバーライドできない |
| \`final variable\` | 再代入できない（参照先の変更は不可、内容の変更は可能） |

認定試験では、\`final\` の3つの用法（クラス、メソッド、変数）の違い、特に \`final\` 参照型変数でオブジェクトの内容を変更できる点がよく問われます。`,
    },
  ],
};
