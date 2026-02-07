import { Chapter } from "@/types/lesson";

export const chapter11: Chapter = {
  id: 11,
  title: "抽象クラスとインターフェース",
  phase: 2,
  description: "抽象化による設計の柔軟性とインターフェースによる多重実装",
  sections: [
    {
      id: "11-1",
      title: "抽象クラス",
      content: `## 抽象クラス

抽象クラス（abstract class）は、直接インスタンス化できないクラスです。
共通の基盤を定義しつつ、具体的な実装はサブクラスに委ねるために使用します。

### 抽象クラスの基本

\`\`\`java
// abstract キーワードでクラスを宣言
public abstract class Shape {
    String color;

    // 通常のコンストラクタ（サブクラスから super() で呼ばれる）
    public Shape(String color) {
        this.color = color;
    }

    // 抽象メソッド: 処理の中身がない（サブクラスで実装を強制）
    public abstract double area();
    public abstract double perimeter();

    // 具象メソッド: 通常のメソッドも持てる
    public void displayInfo() {
        System.out.println("色: " + color);
        System.out.println("面積: " + area());
        System.out.println("周囲長: " + perimeter());
    }
}
\`\`\`

### 抽象クラスの実装

\`\`\`java
public class Circle extends Shape {
    double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }

    @Override
    public double perimeter() {
        return 2 * Math.PI * radius;
    }
}

public class Rectangle extends Shape {
    double width, height;

    public Rectangle(String color, double width, double height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    @Override
    public double area() {
        return width * height;
    }

    @Override
    public double perimeter() {
        return 2 * (width + height);
    }
}
\`\`\`

\`\`\`java
public class Main {
    public static void main(String[] args) {
        // Shape shape = new Shape("赤"); // コンパイルエラー！抽象クラスはインスタンス化不可

        Shape circle = new Circle("赤", 5.0);
        Shape rect = new Rectangle("青", 4.0, 6.0);

        circle.displayInfo();
        // 出力:
        // 色: 赤
        // 面積: 78.53981633974483
        // 周囲長: 31.41592653589793

        rect.displayInfo();
        // 出力:
        // 色: 青
        // 面積: 24.0
        // 周囲長: 20.0
    }
}
\`\`\`

### 抽象クラスのルール

\`\`\`java
// ルール1: abstract メソッドを1つでも持つクラスは abstract にしなければならない
// abstract class MyClass { abstract void method(); } // OK
// class MyClass { abstract void method(); }          // コンパイルエラー！

// ルール2: abstract クラスは abstract メソッドを持たなくてもよい
abstract class EmptyAbstract {
    public void concreteMethod() {
        System.out.println("具象メソッド");
    }
    // 抽象メソッドがなくても abstract クラスとして有効
}

// ルール3: abstract メソッドに本体は書けない
// abstract void method() { } // コンパイルエラー！

// ルール4: abstract は final と同時に使えない
// abstract final class MyClass { } // コンパイルエラー！矛盾する

// ルール5: abstract は private と同時に使えない
// abstract class MyClass {
//     private abstract void method(); // コンパイルエラー！
// }

// ルール6: abstract は static と同時に使えない（メソッドの場合）
// abstract class MyClass {
//     static abstract void method(); // コンパイルエラー！
// }
\`\`\`

### 抽象クラスの部分実装

\`\`\`java
abstract class Animal {
    abstract void makeSound();
    abstract void move();
}

// 一部のメソッドだけ実装する抽象サブクラス
abstract class Pet extends Animal {
    @Override
    void move() {
        System.out.println("歩く");
    }
    // makeSound() は実装しない → 依然として abstract
}

// すべてのメソッドを実装する具象サブクラス
class Dog extends Pet {
    @Override
    void makeSound() {
        System.out.println("ワン！");
    }
}
\`\`\`

認定試験では、抽象クラスのインスタンス化不可、抽象メソッドの実装義務、修飾子の組み合わせ制約が頻出です。`,
    },
    {
      id: "11-2",
      title: "インターフェースの基本",
      content: `## インターフェースの基本

インターフェース（interface）は、クラスが実装すべきメソッドのシグネチャを定義する型です。
「何ができるか」を規定し、「どのように実現するか」は実装クラスに委ねます。

### インターフェースの宣言と実装

\`\`\`java
// インターフェースの宣言
public interface Printable {
    void print(); // 暗黙的に public abstract
}

public interface Saveable {
    void save(String filename);
    boolean isModified();
}

// インターフェースの実装（implements キーワード）
public class Document implements Printable, Saveable {
    private String content;
    private boolean modified;

    public Document(String content) {
        this.content = content;
        this.modified = false;
    }

    @Override
    public void print() {
        System.out.println("印刷中: " + content);
    }

    @Override
    public void save(String filename) {
        System.out.println(filename + " に保存しました");
        this.modified = false;
    }

    @Override
    public boolean isModified() {
        return modified;
    }
}
\`\`\`

### インターフェースの特徴

\`\`\`java
public interface MyInterface {
    // メソッドは暗黙的に public abstract（Java 8以前）
    void method1();
    // public abstract void method1(); と同じ

    // 定数フィールドは暗黙的に public static final
    int MAX_SIZE = 100;
    // public static final int MAX_SIZE = 100; と同じ

    // インスタンスフィールドは持てない
    // int count; // コンパイルエラー！

    // コンストラクタは持てない
    // MyInterface() { } // コンパイルエラー！
}
\`\`\`

### インターフェース型の変数

インターフェース型の変数で、実装クラスのインスタンスを参照できます。

\`\`\`java
public interface Flyable {
    void fly();
}

public class Bird implements Flyable {
    @Override
    public void fly() {
        System.out.println("鳥が空を飛ぶ");
    }
}

public class Airplane implements Flyable {
    @Override
    public void fly() {
        System.out.println("飛行機が飛ぶ");
    }
}
\`\`\`

\`\`\`java
public class Main {
    public static void main(String[] args) {
        // インターフェース型の変数に実装クラスのインスタンスを代入
        Flyable f1 = new Bird();
        Flyable f2 = new Airplane();

        f1.fly(); // 鳥が空を飛ぶ
        f2.fly(); // 飛行機が飛ぶ

        // ポリモーフィズムが適用される
        Flyable[] flyables = { new Bird(), new Airplane() };
        for (Flyable f : flyables) {
            f.fly();
        }
    }
}
\`\`\`

### 抽象クラスとインターフェースの使い分け

| 特徴 | 抽象クラス | インターフェース |
|:---|:---|:---|
| 多重継承/実装 | 1つのみ（extends） | 複数可能（implements） |
| コンストラクタ | 持てる | 持てない |
| インスタンスフィールド | 持てる | 持てない（定数のみ） |
| メソッド実装 | 具象メソッド可 | default/static のみ（Java 8+） |
| 用途 | 「is-a」関係 | 「can-do」関係（能力の定義） |

\`\`\`java
// 抽象クラス: 「何であるか」を定義（is-a）
abstract class Animal {
    abstract void eat();
}

// インターフェース: 「何ができるか」を定義（can-do）
interface Swimmable {
    void swim();
}

// 組み合わせて使う
class Duck extends Animal implements Swimmable {
    @Override
    void eat() { System.out.println("餌を食べる"); }

    @Override
    public void swim() { System.out.println("水面を泳ぐ"); }
}
\`\`\`

認定試験では、インターフェースの暗黙的な修飾子、抽象クラスとの違い、\`implements\`の使い方が頻出です。`,
    },
    {
      id: "11-3",
      title: "defaultメソッドとstaticメソッド",
      content: `## defaultメソッドとstaticメソッド

Java 8から、インターフェースに実装を持つメソッドを定義できるようになりました。
これにより、後方互換性を保ちながらインターフェースを拡張できます。

### default メソッド

\`default\`メソッドは、インターフェースに実装を持たせるメソッドです。

\`\`\`java
public interface Greeting {
    // 抽象メソッド（従来通り）
    String getName();

    // default メソッド: 実装を持つ
    default void greet() {
        System.out.println("こんにちは、" + getName() + "さん！");
    }

    default void farewell() {
        System.out.println("さようなら、" + getName() + "さん！");
    }
}

public class JapaneseUser implements Greeting {
    private String name;

    public JapaneseUser(String name) {
        this.name = name;
    }

    @Override
    public String getName() {
        return name;
    }

    // default メソッドはそのまま使える（オーバーライドも可能）
    @Override
    public void greet() {
        System.out.println("こんにちは、" + getName() + "様！");
    }
    // farewell() はデフォルト実装をそのまま使用
}
\`\`\`

\`\`\`java
public class Main {
    public static void main(String[] args) {
        JapaneseUser user = new JapaneseUser("田中");
        user.greet();    // こんにちは、田中様！（オーバーライド版）
        user.farewell(); // さようなら、田中さん！（デフォルト実装）
    }
}
\`\`\`

### default メソッドの競合

複数のインターフェースに同名のdefaultメソッドがある場合、実装クラスでオーバーライドが必要です。

\`\`\`java
public interface InterfaceA {
    default void hello() {
        System.out.println("Hello from A");
    }
}

public interface InterfaceB {
    default void hello() {
        System.out.println("Hello from B");
    }
}

public class MyClass implements InterfaceA, InterfaceB {
    // 両方のインターフェースに hello() がある → オーバーライド必須
    @Override
    public void hello() {
        // 特定のインターフェースの default を呼ぶことも可能
        InterfaceA.super.hello(); // Hello from A
        InterfaceB.super.hello(); // Hello from B
        System.out.println("Hello from MyClass");
    }
}
\`\`\`

### static メソッド

Java 8からインターフェースに\`static\`メソッドも定義できるようになりました。

\`\`\`java
public interface MathUtils {
    // static メソッド: インターフェース名で呼び出す
    static int add(int a, int b) {
        return a + b;
    }

    static int multiply(int a, int b) {
        return a * b;
    }

    static boolean isPositive(int n) {
        return n > 0;
    }
}
\`\`\`

\`\`\`java
public class Main {
    public static void main(String[] args) {
        // static メソッドはインターフェース名で呼び出す
        int sum = MathUtils.add(3, 5);           // 8
        int product = MathUtils.multiply(4, 6);   // 24
        boolean positive = MathUtils.isPositive(10); // true

        System.out.println("合計: " + sum);
        System.out.println("積: " + product);
        System.out.println("正の数: " + positive);
    }
}
\`\`\`

### static メソッドの制約

\`\`\`java
public interface MyInterface {
    static void staticMethod() {
        System.out.println("Interface static");
    }
}

public class MyClass implements MyInterface {
    // インターフェースの static メソッドは継承されない
    // MyClass.staticMethod(); // コンパイルエラー！

    // 呼び出しはインターフェース名経由のみ
    // MyInterface.staticMethod(); // OK
}
\`\`\`

### private メソッド（Java 9以降）

Java 9からインターフェース内に\`private\`メソッドを定義できるようになりました。

\`\`\`java
public interface Logger {
    default void logInfo(String message) {
        log("INFO", message);
    }

    default void logError(String message) {
        log("ERROR", message);
    }

    // private メソッド: default メソッドから共通処理を抽出
    private void log(String level, String message) {
        System.out.println("[" + level + "] " + java.time.LocalDateTime.now() + " - " + message);
    }

    // private static メソッドも可能
    private static String formatMessage(String msg) {
        return msg.trim().toUpperCase();
    }
}
\`\`\`

### メソッドの種類まとめ（Java 9以降）

| 修飾子 | 実装 | 継承 | 用途 |
|:---|:---:|:---:|:---|
| abstract（デフォルト） | なし | される | 実装を強制 |
| default | あり | される | デフォルト動作の提供 |
| static | あり | されない | ユーティリティメソッド |
| private | あり | されない | default の共通処理抽出 |

認定試験では、defaultメソッドの競合解決、staticメソッドの呼び出し方法、各メソッド種別の特性が頻出です。`,
    },
    {
      id: "11-4",
      title: "インターフェースの多重実装",
      content: `## インターフェースの多重実装

Javaではクラスの多重継承はできませんが、インターフェースは複数実装（多重実装）できます。
これにより、クラスに複数の能力を持たせることが可能です。

### 多重実装の基本

\`\`\`java
public interface Flyable {
    void fly();
}

public interface Swimmable {
    void swim();
}

public interface Runnable {
    void run();
}

// 複数のインターフェースを実装
public class Duck implements Flyable, Swimmable, Runnable {
    @Override
    public void fly() {
        System.out.println("アヒルが空を飛ぶ");
    }

    @Override
    public void swim() {
        System.out.println("アヒルが水面を泳ぐ");
    }

    @Override
    public void run() {
        System.out.println("アヒルが走る");
    }
}
\`\`\`

\`\`\`java
public class Main {
    public static void main(String[] args) {
        Duck duck = new Duck();

        // 各インターフェース型の変数に代入可能
        Flyable flyer = duck;
        Swimmable swimmer = duck;
        Runnable runner = duck;

        flyer.fly();     // アヒルが空を飛ぶ
        swimmer.swim();  // アヒルが水面を泳ぐ
        runner.run();    // アヒルが走る
    }
}
\`\`\`

### extends と implements の組み合わせ

\`\`\`java
public abstract class Animal {
    String name;

    public Animal(String name) {
        this.name = name;
    }

    public abstract void eat();
}

public interface Trainable {
    void train(String command);
    default void showTrick() {
        System.out.println("芸を披露します");
    }
}

public interface Loveable {
    void cuddle();
}

// extends と implements を同時に使う
// extends は1つ、implements は複数可能
public class Dog extends Animal implements Trainable, Loveable {
    public Dog(String name) {
        super(name);
    }

    @Override
    public void eat() {
        System.out.println(name + "がドッグフードを食べる");
    }

    @Override
    public void train(String command) {
        System.out.println(name + "が「" + command + "」を覚えた");
    }

    @Override
    public void cuddle() {
        System.out.println(name + "を抱きしめる");
    }
}
\`\`\`

### インターフェースの継承

インターフェース同士も\`extends\`で継承でき、しかも多重継承が可能です。

\`\`\`java
public interface Readable {
    void read();
}

public interface Writable {
    void write();
}

// インターフェースは複数のインターフェースを extends できる
public interface ReadWritable extends Readable, Writable {
    void flush();
}

// ReadWritable を実装するクラスは、3つのメソッドすべてを実装する必要がある
public class FileHandler implements ReadWritable {
    @Override
    public void read() {
        System.out.println("ファイルを読み込み");
    }

    @Override
    public void write() {
        System.out.println("ファイルに書き込み");
    }

    @Override
    public void flush() {
        System.out.println("バッファをフラッシュ");
    }
}
\`\`\`

### 型としてのインターフェースの活用

\`\`\`java
public interface Comparable<T> {
    int compareTo(T other);
}

public class Student implements Comparable<Student> {
    String name;
    int score;

    public Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(this.score, other.score);
    }

    @Override
    public String toString() {
        return name + "(" + score + "点)";
    }
}
\`\`\`

\`\`\`java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        Student[] students = {
            new Student("田中", 85),
            new Student("佐藤", 92),
            new Student("鈴木", 78)
        };

        Arrays.sort(students); // Comparable の compareTo で並び替え
        System.out.println(Arrays.toString(students));
        // [鈴木(78点), 田中(85点), 佐藤(92点)]
    }
}
\`\`\`

### 多重実装の注意点

\`\`\`java
// 同じシグネチャのメソッドが複数のインターフェースにある場合
interface A { void doSomething(); }
interface B { void doSomething(); }

class MyClass implements A, B {
    @Override
    public void doSomething() {
        // 1つの実装で両方のインターフェースを満たす
        System.out.println("A と B 両方の doSomething を実装");
    }
}
\`\`\`

認定試験では、\`extends\`と\`implements\`の併用順序、インターフェースの多重継承、型としての利用が頻出です。`,
    },
    {
      id: "11-5",
      title: "sealed クラスとインターフェース",
      content: `## sealed クラスとインターフェース

Java 17で正式に導入された\`sealed\`（シールド）は、クラスやインターフェースを継承・実装できるクラスを限定する機能です。
継承の範囲を明確に制御することで、型安全性と設計の意図を強化できます。

### sealed クラスの基本

\`\`\`java
// sealed クラス: permits で許可するサブクラスを明示
public sealed class Shape permits Circle, Rectangle, Triangle {
    private String color;

    public Shape(String color) {
        this.color = color;
    }

    public String getColor() {
        return color;
    }
}

// 許可されたサブクラスは final, sealed, non-sealed のいずれかを指定する必要がある

// final: これ以上継承できない
public final class Circle extends Shape {
    private double radius;

    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
}

// sealed: さらに限定的な継承を許可
public sealed class Rectangle extends Shape permits Square {
    private double width, height;

    public Rectangle(String color, double width, double height) {
        super(color);
        this.width = width;
        this.height = height;
    }
}

// non-sealed: 制限なく継承可能に戻す
public non-sealed class Triangle extends Shape {
    public Triangle(String color) {
        super(color);
    }
}
\`\`\`

### サブクラスの修飾子

\`\`\`java
// final: 継承チェーン終了
final class Square extends Rectangle {
    public Square(String color, double side) {
        super(color, side, side);
    }
}

// non-sealed クラスは自由に継承できる
class RightTriangle extends Triangle {
    public RightTriangle(String color) {
        super(color);
    }
}

class EquilateralTriangle extends Triangle {
    public EquilateralTriangle(String color) {
        super(color);
    }
}

// 許可されていないクラスは継承できない
// class Pentagon extends Shape { } // コンパイルエラー！permits に含まれていない
\`\`\`

### sealed インターフェース

\`\`\`java
public sealed interface Payment permits CreditCard, BankTransfer, DigitalWallet {
    double getAmount();
    String getDescription();
}

public final class CreditCard implements Payment {
    private double amount;
    private String cardNumber;

    public CreditCard(double amount, String cardNumber) {
        this.amount = amount;
        this.cardNumber = cardNumber;
    }

    @Override
    public double getAmount() { return amount; }

    @Override
    public String getDescription() {
        return "クレジットカード: " + cardNumber;
    }
}

public final class BankTransfer implements Payment {
    private double amount;

    public BankTransfer(double amount) {
        this.amount = amount;
    }

    @Override
    public double getAmount() { return amount; }

    @Override
    public String getDescription() {
        return "銀行振込: " + amount + "円";
    }
}

public non-sealed class DigitalWallet implements Payment {
    private double amount;

    public DigitalWallet(double amount) {
        this.amount = amount;
    }

    @Override
    public double getAmount() { return amount; }

    @Override
    public String getDescription() {
        return "電子決済: " + amount + "円";
    }
}
\`\`\`

### sealed と switch 式（パターンマッチング）

sealed クラスの主要な利点の1つは、switch 式との組み合わせです。

\`\`\`java
// Java 21以降のパターンマッチング switch
public static String describe(Shape shape) {
    return switch (shape) {
        case Circle c -> "円（半径あり）";
        case Rectangle r -> "長方形";
        case Triangle t -> "三角形";
        // sealed なので、すべてのサブクラスを網羅すれば default 不要
    };
}
\`\`\`

### sealed のルール

\`\`\`java
// ルール1: permits に指定するクラスは同じモジュールまたは同じパッケージに存在すること

// ルール2: permits に指定されたクラスは、そのsealed型を直接継承/実装すること

// ルール3: permits に指定されたサブクラスは以下のいずれかの修飾子が必須
//   - final:      継承チェーンを終了
//   - sealed:     さらに限定的な継承を許可
//   - non-sealed: 継承制限を解除

// ルール4: 同じファイル内のサブクラスは permits を省略できる
sealed class Color { }     // permits を省略
final class Red extends Color { }
final class Blue extends Color { }
final class Green extends Color { }
// 同じファイル内のサブクラスは自動的に permits に含まれる
\`\`\`

### sealed クラスの使いどころ

\`\`\`java
// 代数的データ型（ADT）の表現
public sealed interface Result<T> permits Success, Failure {
}

public record Success<T>(T value) implements Result<T> { }
public record Failure<T>(String error) implements Result<T> { }

// 使用例
Result<Integer> result = new Success<>(42);
switch (result) {
    case Success<Integer> s -> System.out.println("成功: " + s.value());
    case Failure<Integer> f -> System.out.println("失敗: " + f.error());
}
\`\`\`

認定試験では、\`sealed\`/\`permits\`の構文、サブクラスの修飾子要件（final/sealed/non-sealed）、許可されないクラスの継承制限が出題されます。`,
    },
  ],
};
