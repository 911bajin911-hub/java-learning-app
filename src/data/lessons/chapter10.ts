import { Chapter } from "@/types/lesson";

export const chapter10: Chapter = {
  id: 10,
  title: "ポリモーフィズム",
  phase: 2,
  description: "アップキャスト、ダウンキャスト、動的バインディングによる多態性の理解",
  sections: [
    {
      id: "10-1",
      title: "ポリモーフィズムとは",
      content: `## ポリモーフィズムとは

ポリモーフィズム（多態性）はオブジェクト指向プログラミングの三大要素の一つであり、「同じインターフェースで異なる振る舞いを実現する」仕組みです。
Javaにおけるポリモーフィズムは、主に継承とメソッドオーバーライドによって実現されます。

### ポリモーフィズムの基本例

\`\`\`java
public class Shape {
    public double getArea() {
        return 0;
    }

    public String describe() {
        return "図形";
    }
}

public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double getArea() {
        return Math.PI * radius * radius;
    }

    @Override
    public String describe() {
        return "円（半径: " + radius + "）";
    }
}

public class Rectangle extends Shape {
    private double width, height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public double getArea() {
        return width * height;
    }

    @Override
    public String describe() {
        return "長方形（" + width + " × " + height + "）";
    }
}
\`\`\`

### ポリモーフィズムの活用

\`\`\`java
public class Main {
    public static void main(String[] args) {
        // 親クラス型の変数でサブクラスのオブジェクトを参照
        Shape shape1 = new Circle(5.0);
        Shape shape2 = new Rectangle(4.0, 6.0);

        // 同じメソッド呼び出しでも異なる結果が返る
        System.out.println(shape1.describe());  // "円（半径: 5.0）"
        System.out.println(shape2.describe());  // "長方形（4.0 × 6.0）"

        System.out.println(shape1.getArea());   // 78.539...
        System.out.println(shape2.getArea());   // 24.0
    }
}
\`\`\`

### 配列やコレクションでの活用

ポリモーフィズムの真価は、異なる型のオブジェクトを統一的に扱えることにあります。

\`\`\`java
public class PolymorphismDemo {
    public static void main(String[] args) {
        // 異なる型のオブジェクトを1つの配列で管理
        Shape[] shapes = {
            new Circle(3.0),
            new Rectangle(4.0, 5.0),
            new Circle(7.0),
            new Rectangle(2.0, 8.0)
        };

        // 統一的に処理できる
        double totalArea = 0;
        for (Shape shape : shapes) {
            System.out.println(shape.describe() + " → 面積: " + shape.getArea());
            totalArea += shape.getArea();
        }
        System.out.println("合計面積: " + totalArea);
    }

    // メソッドの引数でもポリモーフィズムを活用できる
    public static void printShapeInfo(Shape shape) {
        System.out.println("図形: " + shape.describe());
        System.out.println("面積: " + shape.getArea());
    }
}
\`\`\`

### ポリモーフィズムのメリット

- **コードの柔軟性**: 新しいサブクラスを追加しても既存のコードを変更する必要がない
- **コードの再利用性**: 共通の処理を親クラス型で記述できる
- **保守性の向上**: 型に依存しない統一的な処理が可能
- **拡張性**: Open-Closed原則（拡張に開き、修正に閉じる）を実現しやすい

認定試験では、ポリモーフィズムによってどのメソッドが呼び出されるか（コンパイル時の型と実行時の型の違い）を問う問題が頻出です。`,
    },
    {
      id: "10-2",
      title: "アップキャスト",
      content: `## アップキャスト

アップキャスト（upcasting）とは、サブクラス型のオブジェクトをスーパークラス型の変数に代入することです。
継承関係において「下位（子）から上位（親）へ」の変換であるため、アップキャストと呼ばれます。

### アップキャストの基本

アップキャストは暗黙的（自動的）に行われ、キャスト演算子は不要です。

\`\`\`java
public class Animal {
    public void eat() {
        System.out.println("動物が食事中");
    }

    public void sleep() {
        System.out.println("動物が睡眠中");
    }
}

public class Dog extends Animal {
    public void bark() {
        System.out.println("ワンワン！");
    }

    @Override
    public void eat() {
        System.out.println("犬が食事中");
    }
}
\`\`\`

\`\`\`java
// アップキャスト: Dog → Animal（暗黙的に行われる）
Animal animal = new Dog();  // キャスト演算子不要

// オーバーライドされたメソッドは子クラスのものが呼ばれる
animal.eat();    // "犬が食事中"（Dogのeat()が実行される）
animal.sleep();  // "動物が睡眠中"（Animalのsleep()が実行される）

// Dog固有のメソッドは呼び出せない
// animal.bark();  // コンパイルエラー！Animal型にbark()は定義されていない
\`\`\`

### コンパイル時の型と実行時の型

アップキャストを理解する上で最も重要なのは、**コンパイル時の型（宣言型）**と**実行時の型（実際のオブジェクト型）**の区別です。

\`\`\`java
Animal animal = new Dog();
// コンパイル時の型: Animal（変数の宣言型）
// 実行時の型:     Dog（実際に生成されたオブジェクトの型）
\`\`\`

\`\`\`java
// コンパイル時の型によって呼び出せるメソッドが決まる
// 実行時の型によって実際に実行されるメソッドの実装が決まる

Animal animal = new Dog();
animal.eat();    // コンパイル時: Animal.eat()が存在するのでOK
                 // 実行時: Dog.eat()が呼ばれる（動的バインディング）
// animal.bark(); // コンパイル時: Animal.bark()は存在しないのでエラー
\`\`\`

### アップキャストが使われる場面

\`\`\`java
public class VeterinaryClinic {
    // メソッドの引数として
    public void examine(Animal animal) {
        System.out.println("診察中...");
        animal.eat();  // ポリモーフィズムにより適切なeat()が呼ばれる
    }

    public static void main(String[] args) {
        VeterinaryClinic clinic = new VeterinaryClinic();
        Dog dog = new Dog();
        Cat cat = new Cat();

        // Dog, Cat いずれもAnimal型として渡せる（暗黙のアップキャスト）
        clinic.examine(dog);
        clinic.examine(cat);
    }
}
\`\`\`

\`\`\`java
// コレクションでの使用
import java.util.ArrayList;
import java.util.List;

List<Animal> animals = new ArrayList<>();
animals.add(new Dog());    // アップキャスト
animals.add(new Cat());    // アップキャスト

for (Animal a : animals) {
    a.eat();  // それぞれのサブクラスのeat()が呼ばれる
}
\`\`\`

### フィールドのアクセスに注意

メソッドとは異なり、フィールドはポリモーフィズムの対象になりません。フィールドは**コンパイル時の型**で決まります。

\`\`\`java
public class Parent {
    String type = "Parent";

    public String getType() {
        return "Parent";
    }
}

public class Child extends Parent {
    String type = "Child";

    @Override
    public String getType() {
        return "Child";
    }
}
\`\`\`

\`\`\`java
Parent obj = new Child();  // アップキャスト

// フィールドは宣言型（Parent）のものが使われる
System.out.println(obj.type);       // "Parent"

// メソッドは実行時の型（Child）のものが使われる
System.out.println(obj.getType());  // "Child"
\`\`\`

認定試験では、アップキャスト後にどのメソッドが呼び出せるか、フィールドとメソッドの解決方法の違いが頻出の出題ポイントです。`,
    },
    {
      id: "10-3",
      title: "ダウンキャスト",
      content: `## ダウンキャスト

ダウンキャスト（downcasting）とは、スーパークラス型の変数をサブクラス型に変換することです。
アップキャストとは逆方向の変換であり、**明示的なキャスト演算子**が必要です。

### ダウンキャストの基本

\`\`\`java
public class Animal {
    public void eat() {
        System.out.println("動物が食事中");
    }
}

public class Dog extends Animal {
    public void bark() {
        System.out.println("ワンワン！");
    }
}

public class Cat extends Animal {
    public void meow() {
        System.out.println("ニャー！");
    }
}
\`\`\`

\`\`\`java
Animal animal = new Dog();  // アップキャスト

// Dog固有のメソッドを使いたい場合、ダウンキャストが必要
Dog dog = (Dog) animal;  // ダウンキャスト（明示的キャスト必須）
dog.bark();              // "ワンワン！"
\`\`\`

### ClassCastException

ダウンキャストは実行時の型と互換性がない場合、\`ClassCastException\` が発生します。

\`\`\`java
Animal animal = new Dog();  // 実行時の型はDog

// 正しいダウンキャスト
Dog dog = (Dog) animal;     // OK: 実行時の型がDogなのでDogにキャスト可能

// 不正なダウンキャスト
Cat cat = (Cat) animal;     // ClassCastException発生！
// コンパイルは通るが、実行時にDogをCatにキャストできないためエラー
\`\`\`

\`\`\`java
// コンパイルエラーになるケース（継承関係がない場合）
Animal animal = new Dog();
// String str = (String) animal;  // コンパイルエラー！AnimalとStringに継承関係がない
\`\`\`

### 安全なダウンキャスト

ダウンキャストを行う前に、\`instanceof\` 演算子でチェックすることで \`ClassCastException\` を防止できます。

\`\`\`java
public class SafeCastDemo {
    public static void handleAnimal(Animal animal) {
        animal.eat();  // 共通の処理

        // instanceof でチェックしてから安全にダウンキャスト
        if (animal instanceof Dog) {
            Dog dog = (Dog) animal;
            dog.bark();
        } else if (animal instanceof Cat) {
            Cat cat = (Cat) animal;
            cat.meow();
        }
    }

    public static void main(String[] args) {
        handleAnimal(new Dog());  // "動物が食事中" → "ワンワン！"
        handleAnimal(new Cat());  // "動物が食事中" → "ニャー！"
    }
}
\`\`\`

### Java 16+ パターンマッチング for instanceof

Java 16以降では、\`instanceof\` とダウンキャストを1行で書ける「パターンマッチング」が利用可能です。

\`\`\`java
public class PatternMatchDemo {
    public static void handleAnimal(Animal animal) {
        // Java 16以降: instanceof の中で変数を宣言できる
        if (animal instanceof Dog dog) {
            // dog は既に Dog 型として使える（明示的キャスト不要）
            dog.bark();
        } else if (animal instanceof Cat cat) {
            cat.meow();
        }
    }
}
\`\`\`

### ダウンキャストの連鎖

\`\`\`java
public class Animal { }
public class Mammal extends Animal { }
public class Dog extends Mammal { }
\`\`\`

\`\`\`java
Animal animal = new Dog();

// 一段階ずつダウンキャストすることも可能
Mammal mammal = (Mammal) animal;  // Animal → Mammal
Dog dog = (Dog) mammal;           // Mammal → Dog

// 一気にダウンキャストすることも可能
Dog dog2 = (Dog) animal;          // Animal → Dog（途中をスキップ）
\`\`\`

### キャストとnull

\`null\` はどの参照型にもキャスト可能で、\`ClassCastException\` は発生しません。

\`\`\`java
Animal animal = null;
Dog dog = (Dog) animal;  // OK（nullのキャストはエラーにならない）
System.out.println(dog); // null

// ただし、nullに対してメソッドを呼ぶとNullPointerException
// dog.bark();  // NullPointerException
\`\`\`

認定試験では、どのダウンキャストがコンパイルエラーになるか、どのダウンキャストが実行時に \`ClassCastException\` を投げるかを判断する問題が頻出です。`,
    },
    {
      id: "10-4",
      title: "動的バインディング",
      content: `## 動的バインディング

動的バインディング（Dynamic Binding）とは、メソッド呼び出し時に、コンパイル時ではなく**実行時にオブジェクトの実際の型に基づいてメソッドの実装が決定される**仕組みです。
これはJavaのポリモーフィズムを支える中核的なメカニズムです。

### 静的バインディングと動的バインディング

\`\`\`java
public class Vehicle {
    public String type = "乗り物";

    public void start() {
        System.out.println("乗り物が発進");
    }

    public static void describe() {
        System.out.println("Vehicleクラス");
    }
}

public class Car extends Vehicle {
    public String type = "自動車";

    @Override
    public void start() {
        System.out.println("自動車が発進");
    }

    public static void describe() {
        System.out.println("Carクラス");
    }
}
\`\`\`

\`\`\`java
Vehicle v = new Car();

// 動的バインディング: インスタンスメソッドは実行時の型で決まる
v.start();        // "自動車が発進"（Car.start()が実行される）

// 静的バインディング: フィールドはコンパイル時の型で決まる
System.out.println(v.type);  // "乗り物"（Vehicle.typeが参照される）

// 静的バインディング: staticメソッドはコンパイル時の型で決まる
v.describe();     // "Vehicleクラス"（Vehicle.describe()が実行される）
\`\`\`

### バインディングの種類まとめ

| 要素 | バインディング | 決定タイミング | 基準となる型 |
|:---|:---|:---|:---|
| インスタンスメソッド | 動的 | 実行時 | 実行時の型 |
| staticメソッド | 静的 | コンパイル時 | 宣言型 |
| フィールド | 静的 | コンパイル時 | 宣言型 |
| privateメソッド | 静的 | コンパイル時 | 宣言型 |
| finalメソッド | 静的 | コンパイル時 | 宣言型 |

### 動的バインディングの詳細例

\`\`\`java
public class A {
    public void method() {
        System.out.println("A.method()");
    }
}

public class B extends A {
    @Override
    public void method() {
        System.out.println("B.method()");
    }
}

public class C extends B {
    @Override
    public void method() {
        System.out.println("C.method()");
    }
}
\`\`\`

\`\`\`java
A obj1 = new A();
A obj2 = new B();
A obj3 = new C();

obj1.method();  // "A.method()"
obj2.method();  // "B.method()"
obj3.method();  // "C.method()"

// すべてコンパイル時の型はAだが、実行時の型が異なるため異なるメソッドが呼ばれる
\`\`\`

### メソッド呼び出しの解決プロセス

コンパイラと JVM は以下の手順でメソッドを解決します。

\`\`\`java
public class BindingProcess {
    public static void main(String[] args) {
        Animal animal = new Dog();
        animal.eat();

        // ステップ1（コンパイル時）:
        //   宣言型Animalにeat()メソッドが存在するか確認
        //   → 存在するのでコンパイル成功

        // ステップ2（実行時）:
        //   実行時の型Dogにeat()のオーバーライドがあるか確認
        //   → あればDog.eat()を実行、なければ親クラスをたどって探す
    }
}
\`\`\`

### オーバーロードとの組み合わせ

オーバーロードの解決はコンパイル時、オーバーライドの解決は実行時に行われます。

\`\`\`java
public class Printer {
    public void print(Animal a) {
        System.out.println("Animal: " + a.toString());
    }

    public void print(Dog d) {
        System.out.println("Dog: " + d.toString());
    }
}
\`\`\`

\`\`\`java
Printer printer = new Printer();
Animal animal = new Dog();

// オーバーロードの解決はコンパイル時の型で決まる
printer.print(animal);  // "Animal: ..." が呼ばれる
// animal の宣言型は Animal なので print(Animal a) が選択される

Dog dog = new Dog();
printer.print(dog);     // "Dog: ..." が呼ばれる
// dog の宣言型は Dog なので print(Dog d) が選択される
\`\`\`

### this の動的バインディング

\`\`\`java
public class Parent {
    public void greet() {
        System.out.println("Hello from " + this.getClass().getSimpleName());
        this.introduce();  // this は動的バインディングの対象
    }

    public void introduce() {
        System.out.println("I am Parent");
    }
}

public class Child extends Parent {
    @Override
    public void introduce() {
        System.out.println("I am Child");
    }
}
\`\`\`

\`\`\`java
Parent obj = new Child();
obj.greet();
// 出力:
// Hello from Child
// I am Child  ← greet()内の this.introduce() も動的バインディングされる
\`\`\`

認定試験では、インスタンスメソッド・staticメソッド・フィールドそれぞれのバインディング方式の違いを問う問題が頻出です。
特に、staticメソッドが「オーバーライド」ではなく「隠蔽（hiding）」であることの理解が重要です。`,
    },
    {
      id: "10-5",
      title: "instanceof と型判定",
      content: `## instanceof と型判定

\`instanceof\` 演算子は、オブジェクトが特定の型のインスタンスであるかどうかを判定するために使用します。
ダウンキャストの前の安全性チェックや、型に応じた処理の分岐に欠かせない機能です。

### instanceof の基本

\`\`\`java
public class Animal { }
public class Dog extends Animal { }
public class Cat extends Animal { }
\`\`\`

\`\`\`java
Dog dog = new Dog();

System.out.println(dog instanceof Dog);     // true
System.out.println(dog instanceof Animal);  // true（DogはAnimalのサブクラス）
System.out.println(dog instanceof Object);  // true（すべてのクラスはObjectのサブクラス）
\`\`\`

\`\`\`java
Animal animal = new Dog();

System.out.println(animal instanceof Animal);  // true
System.out.println(animal instanceof Dog);     // true（実行時の型はDog）
System.out.println(animal instanceof Cat);     // false
\`\`\`

### null と instanceof

\`null\` に対する \`instanceof\` は常に \`false\` を返します。

\`\`\`java
Dog dog = null;
System.out.println(dog instanceof Dog);     // false
System.out.println(dog instanceof Animal);  // false
System.out.println(dog instanceof Object);  // false
// null は何の型のインスタンスでもない
\`\`\`

### 安全なダウンキャストパターン

\`\`\`java
public class AnimalHandler {
    public static void handle(Animal animal) {
        if (animal == null) {
            System.out.println("nullが渡されました");
            return;
        }

        // instanceof で型を確認してからダウンキャスト
        if (animal instanceof Dog) {
            Dog dog = (Dog) animal;
            dog.bark();
        } else if (animal instanceof Cat) {
            Cat cat = (Cat) animal;
            cat.meow();
        } else {
            System.out.println("不明な動物: " + animal.getClass().getName());
        }
    }
}
\`\`\`

### Java 16+ パターンマッチング for instanceof

Java 16で正式導入されたパターンマッチングにより、\`instanceof\` チェックとキャストを同時に行えます。

\`\`\`java
public class ModernAnimalHandler {
    public static void handle(Animal animal) {
        // パターン変数を使用（Java 16+）
        if (animal instanceof Dog dog) {
            dog.bark();
        } else if (animal instanceof Cat cat) {
            cat.meow();
        }
    }
}
\`\`\`

### パターン変数のスコープ

\`\`\`java
public class ScopeDemo {
    public static void check(Animal animal) {
        // パターン変数は条件がtrueのスコープ内で有効
        if (animal instanceof Dog dog) {
            dog.bark();  // OK: この中ではdogが使える
        }
        // dog.bark();  // コンパイルエラー: スコープ外

        // 否定形（!）の場合、パターン変数はelse側で有効
        if (!(animal instanceof Dog dog)) {
            System.out.println("犬ではありません");
            // dog は使えない
        } else {
            dog.bark();  // OK: ここではdogが使える
        }

        // 論理演算子との組み合わせ
        if (animal instanceof Dog dog && dog.getAge() > 5) {
            System.out.println("5歳以上の犬です");
        }

        // 注意: || では使えない（dogがnullの可能性がある）
        // if (animal instanceof Dog dog || dog.getAge() > 5) { }  // コンパイルエラー
    }
}
\`\`\`

### instanceof のコンパイル時チェック

コンパイラは、\`instanceof\` の比較が理論上不可能な場合にコンパイルエラーを出します。

\`\`\`java
// 継承関係がないクラス間のinstanceof
Integer num = 10;
// System.out.println(num instanceof String);  // コンパイルエラー！IntegerとStringに継承関係がない

// ただし、インターフェースとの比較はコンパイルエラーにならない
// （実行時にインターフェースを実装している可能性があるため）
System.out.println(num instanceof Comparable);  // true
\`\`\`

### Java 21+ switch式でのパターンマッチング

Java 21以降では、switch式でもパターンマッチングが使えます。

\`\`\`java
public class SwitchPatternDemo {
    public static String describe(Animal animal) {
        return switch (animal) {
            case Dog dog   -> "犬: " + dog.getName();
            case Cat cat   -> "猫: " + cat.getName();
            case null      -> "null";
            default        -> "その他の動物";
        };
    }
}
\`\`\`

### getClass() との違い

\`\`\`java
Animal animal = new Dog();

// instanceof: サブクラスも含めてtrueを返す
System.out.println(animal instanceof Animal);  // true
System.out.println(animal instanceof Dog);     // true

// getClass(): 正確な実行時の型のみ一致
System.out.println(animal.getClass() == Animal.class);  // false
System.out.println(animal.getClass() == Dog.class);     // true
\`\`\`

認定試験では、\`instanceof\` の基本的な使い方、\`null\` との関係、パターンマッチングの構文、そして \`getClass()\` との違いが問われます。
特にJava 16以降のパターンマッチングは新しい出題範囲として注意が必要です。`,
    },
  ],
};
