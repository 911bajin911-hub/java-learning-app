import { Chapter } from "@/types/lesson";

export const chapter16: Chapter = {
  id: 16,
  title: "ジェネリクス",
  phase: 2,
  description: "型パラメータ、境界型、ワイルドカード、型消去などジェネリクスの仕組みと活用法",
  sections: [
    {
      id: "16-1",
      title: "ジェネリクスの基本",
      content: `## ジェネリクスの基本

ジェネリクス（Generics）はJava 5で導入された機能で、クラスやメソッドに型パラメータを指定することで、
型安全なコードを書くことができる仕組みです。コンパイル時に型チェックが行われるため、
実行時の \`ClassCastException\` を防止できます。

### ジェネリクスがない場合の問題

\`\`\`java
// ジェネリクスなしのリスト（Java 5以前のスタイル）
List rawList = new ArrayList();
rawList.add("Hello");
rawList.add(42);        // 任意の型が追加できてしまう

// 取り出す際にキャストが必要で、実行時にエラーの可能性
String s = (String) rawList.get(0);  // OK
String s2 = (String) rawList.get(1); // ClassCastException（実行時エラー）
\`\`\`

### ジェネリクスを使った場合

\`\`\`java
// ジェネリクスを使ったリスト
List<String> typedList = new ArrayList<>();
typedList.add("Hello");
// typedList.add(42);   // コンパイルエラー（String以外は追加できない）

// キャスト不要で安全に取り出せる
String s = typedList.get(0);  // キャストなしでOK
\`\`\`

### 型パラメータの命名規約

型パラメータには慣例として1文字の大文字を使います。

| 型パラメータ | 意味 | 使用例 |
|:---|:---|:---|
| \`T\` | Type（一般的な型） | \`List<T>\`, \`Box<T>\` |
| \`E\` | Element（コレクションの要素） | \`Collection<E>\` |
| \`K\` | Key（マップのキー） | \`Map<K, V>\` |
| \`V\` | Value（マップの値） | \`Map<K, V>\` |
| \`N\` | Number（数値型） | \`Calculator<N>\` |
| \`S, U\` | 2番目、3番目の型 | \`Pair<S, U>\` |

### ダイヤモンド演算子（<>）

Java 7以降、右辺の型パラメータを省略できるようになりました。

\`\`\`java
// Java 7以前
List<String> list1 = new ArrayList<String>();
Map<String, List<Integer>> map1 = new HashMap<String, List<Integer>>();

// Java 7以降（ダイヤモンド演算子）
List<String> list2 = new ArrayList<>();
Map<String, List<Integer>> map2 = new HashMap<>();

// ローカル変数の型推論（Java 10以降の var）
var list3 = new ArrayList<String>();  // list3 は ArrayList<String> 型
\`\`\`

### Raw型の警告

ジェネリクスのないコレクションを使うとコンパイラが警告を出します。

\`\`\`java
// Raw型（型パラメータを指定しない）→ コンパイル警告
List rawList = new ArrayList();  // 警告: raw type
rawList.add("Hello");            // 警告: unchecked call

// ジェネリクス型に Raw型を代入
List<String> typed = rawList;    // 警告: unchecked assignment

// @SuppressWarnings で警告を抑制できる（推奨しない）
@SuppressWarnings("unchecked")
List<String> suppressed = rawList;
\`\`\`

> **試験ポイント**: Raw型のコードはコンパイルは通りますが警告が出ます。Raw型とジェネリクス型は互いに代入可能ですが、型安全性が失われます。`,
    },
    {
      id: "16-2",
      title: "ジェネリッククラスとメソッド",
      content: `## ジェネリッククラスとメソッド

独自のジェネリッククラスやジェネリックメソッドを定義することで、
型安全で再利用性の高いコードを書くことができます。

### ジェネリッククラスの定義

\`\`\`java
// 単一の型パラメータを持つクラス
public class Box<T> {
    private T item;

    public Box(T item) {
        this.item = item;
    }

    public T getItem() {
        return item;
    }

    public void setItem(T item) {
        this.item = item;
    }
}

// 使用例
Box<String> stringBox = new Box<>("Hello");
String s = stringBox.getItem();  // キャスト不要

Box<Integer> intBox = new Box<>(42);
int n = intBox.getItem();  // アンボクシングも自動

Box<List<String>> listBox = new Box<>(List.of("A", "B"));
List<String> list = listBox.getItem();
\`\`\`

### 複数の型パラメータを持つクラス

\`\`\`java
public class Pair<K, V> {
    private K key;
    private V value;

    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    public K getKey() { return key; }
    public V getValue() { return value; }

    @Override
    public String toString() {
        return key + "=" + value;
    }
}

// 使用例
Pair<String, Integer> pair = new Pair<>("age", 25);
System.out.println(pair.getKey());    // "age"
System.out.println(pair.getValue());  // 25

Pair<Integer, List<String>> complex = new Pair<>(1, List.of("A", "B"));
\`\`\`

### ジェネリックメソッド

クラス全体ではなく、特定のメソッドだけに型パラメータを持たせることができます。
型パラメータは戻り値型の前に宣言します。

\`\`\`java
public class Utility {

    // ジェネリックメソッド（static）
    public static <T> List<T> arrayToList(T[] array) {
        List<T> list = new ArrayList<>();
        for (T element : array) {
            list.add(element);
        }
        return list;
    }

    // 複数の型パラメータを持つメソッド
    public static <K, V> Map<K, V> createMap(K key, V value) {
        Map<K, V> map = new HashMap<>();
        map.put(key, value);
        return map;
    }

    // 戻り値にジェネリクスを使うメソッド
    public static <T> T getFirst(List<T> list) {
        if (list == null || list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
}

// 使用例（型推論により型パラメータを省略できる）
String[] array = {"A", "B", "C"};
List<String> list = Utility.arrayToList(array);

// 明示的に型パラメータを指定する場合
List<String> list2 = Utility.<String>arrayToList(array);

// getFirst は型推論される
String first = Utility.getFirst(List.of("X", "Y", "Z"));
\`\`\`

### ジェネリッククラスの継承

\`\`\`java
// ジェネリッククラスを継承する方法

// 型パラメータをそのまま引き継ぐ
public class SpecialBox<T> extends Box<T> {
    public SpecialBox(T item) {
        super(item);
    }
}

// 型パラメータを具体型で固定する
public class StringBox extends Box<String> {
    public StringBox(String item) {
        super(item);
    }
}

// 新たな型パラメータを追加する
public class TaggedBox<T, TAG> extends Box<T> {
    private TAG tag;

    public TaggedBox(T item, TAG tag) {
        super(item);
        this.tag = tag;
    }

    public TAG getTag() { return tag; }
}
\`\`\`

### ジェネリックインターフェース

\`\`\`java
// ジェネリックインターフェースの定義
public interface Repository<T> {
    void save(T entity);
    T findById(int id);
    List<T> findAll();
}

// 具体型で実装
public class UserRepository implements Repository<User> {
    @Override
    public void save(User entity) { /* 実装 */ }

    @Override
    public User findById(int id) { /* 実装 */ return null; }

    @Override
    public List<User> findAll() { /* 実装 */ return new ArrayList<>(); }
}
\`\`\`

> **試験ポイント**: ジェネリックメソッドの型パラメータ宣言は戻り値型の直前に記述します（例: \`<T> List<T> method()\`）。static メソッドではクラスの型パラメータは使用できないため、メソッド独自の型パラメータを宣言する必要があります。`,
    },
    {
      id: "16-3",
      title: "境界型パラメータ",
      content: `## 境界型パラメータ

境界型パラメータ（Bounded Type Parameters）を使うと、
型パラメータに指定できる型を特定のクラスやインターフェースのサブタイプに制限できます。

### 上限境界（extends）

\`extends\` キーワードを使って、型パラメータの上限を指定します。

\`\`\`java
// T は Number またはそのサブクラスのみ受け付ける
public class NumberBox<T extends Number> {
    private T value;

    public NumberBox(T value) {
        this.value = value;
    }

    public double doubleValue() {
        // Number のメソッドを呼べる（T は Number のサブタイプと保証される）
        return value.doubleValue();
    }

    public T getValue() {
        return value;
    }
}

// 使用例
NumberBox<Integer> intBox = new NumberBox<>(42);
NumberBox<Double> doubleBox = new NumberBox<>(3.14);
// NumberBox<String> strBox = new NumberBox<>("Hello");  // コンパイルエラー
\`\`\`

### 境界型パラメータを持つメソッド

\`\`\`java
// T が Comparable を実装していることを要求
public static <T extends Comparable<T>> T findMax(List<T> list) {
    if (list == null || list.isEmpty()) {
        throw new IllegalArgumentException("リストが空です");
    }
    T max = list.get(0);
    for (T element : list) {
        if (element.compareTo(max) > 0) {
            max = element;
        }
    }
    return max;
}

// 使用例
List<Integer> numbers = List.of(3, 1, 4, 1, 5, 9);
int max = findMax(numbers);  // 9

List<String> words = List.of("banana", "apple", "cherry");
String maxWord = findMax(words);  // "cherry"
\`\`\`

### 複数の境界（Multiple Bounds）

型パラメータに複数の境界を指定できます。クラスは1つまで（先頭に記述）、インターフェースは複数指定可能です。

\`\`\`java
// T は Number を継承し、かつ Comparable を実装している必要がある
public class SortableBox<T extends Number & Comparable<T>> {
    private T value;

    public SortableBox(T value) {
        this.value = value;
    }

    public boolean isGreaterThan(SortableBox<T> other) {
        return this.value.compareTo(other.value) > 0;
    }

    public double toDouble() {
        return value.doubleValue();
    }
}

// Integer は Number を継承し、Comparable<Integer> を実装している
SortableBox<Integer> box1 = new SortableBox<>(10);
SortableBox<Integer> box2 = new SortableBox<>(20);
System.out.println(box1.isGreaterThan(box2));  // false
\`\`\`

\`\`\`java
// 複数のインターフェースを境界として指定
public interface Printable {
    void print();
}

public interface Loggable {
    void log();
}

// T は Printable と Loggable の両方を実装していなければならない
public static <T extends Printable & Loggable> void process(T item) {
    item.print();
    item.log();
}
\`\`\`

### 再帰的な型境界

自分自身を型パラメータに含む再帰的な境界もよく使われます。

\`\`\`java
// Comparable の典型的な再帰的型境界
public class Student implements Comparable<Student> {
    private String name;
    private int score;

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
        return name + "(" + score + ")";
    }
}

// Enum の定義でも再帰的型境界が使われている
// public abstract class Enum<E extends Enum<E>> implements Comparable<E>
\`\`\`

### 境界型とメソッド呼び出し

\`\`\`java
// 境界を指定しない場合、T は Object として扱われる
public static <T> void printObject(T item) {
    // item.length();  // コンパイルエラー（Object にはlengthメソッドがない）
    System.out.println(item.toString());  // toString() は OK（Objectのメソッド）
}

// 境界を指定すると、その型のメソッドが使える
public static <T extends CharSequence> void printLength(T item) {
    System.out.println(item.length());  // OK（CharSequence のメソッド）
}

printLength("Hello");               // 5
printLength(new StringBuilder("Hi")); // 2
\`\`\`

> **試験ポイント**: 複数の境界を指定する場合、クラスは1つだけ先頭に記述し、その後にインターフェースを \`&\` で繋げます。例えば \`<T extends ClassA & InterfaceB & InterfaceC>\` のように記述します。クラスを2つ指定することはできません。`,
    },
    {
      id: "16-4",
      title: "ワイルドカード",
      content: `## ワイルドカード

ワイルドカード（\`?\`）はジェネリクスの柔軟性を高める重要な機能です。
メソッドの引数や変数の型において、受け取れるジェネリクス型の範囲を指定するために使います。

### 非境界ワイルドカード（Unbounded Wildcard）

\`?\` は「どんな型でもよい」ことを表します。

\`\`\`java
// 任意の型の List を受け取れる
public static void printList(List<?> list) {
    for (Object element : list) {
        System.out.println(element);
    }
}

// どんな型の List でも渡せる
printList(List.of("A", "B", "C"));      // String の List
printList(List.of(1, 2, 3));            // Integer の List
printList(List.of(true, false));        // Boolean の List

// List<?> には要素を追加できない（nullのみ可能）
List<?> unknownList = new ArrayList<String>();
// unknownList.add("Hello");  // コンパイルエラー
unknownList.add(null);        // null のみOK
\`\`\`

### 上限境界ワイルドカード（Upper Bounded Wildcard）

\`? extends T\` は「T またはそのサブタイプ」を表します。主に読み取り専用の目的で使います。

\`\`\`java
// Number またはそのサブクラスの List を受け取れる
public static double sum(List<? extends Number> list) {
    double total = 0;
    for (Number num : list) {
        total += num.doubleValue();
    }
    return total;
}

// Integer, Double, Long 等の List を渡せる
System.out.println(sum(List.of(1, 2, 3)));         // 6.0
System.out.println(sum(List.of(1.5, 2.5, 3.5)));   // 7.5
System.out.println(sum(List.of(10L, 20L, 30L)));    // 60.0

// 読み取りは可能だが、追加はできない
List<? extends Number> numList = new ArrayList<Integer>();
Number n = numList.get(0);  // 読み取りOK（Number 型で受け取れる）
// numList.add(42);          // コンパイルエラー（実際の型が不明）
\`\`\`

### 下限境界ワイルドカード（Lower Bounded Wildcard）

\`? super T\` は「T またはそのスーパータイプ」を表します。主に書き込みの目的で使います。

\`\`\`java
// Integer またはその親クラスの List に要素を追加する
public static void addNumbers(List<? super Integer> list) {
    list.add(1);
    list.add(2);
    list.add(3);
}

// Integer, Number, Object 型の List を渡せる
List<Integer> intList = new ArrayList<>();
addNumbers(intList);
System.out.println(intList);  // [1, 2, 3]

List<Number> numList = new ArrayList<>();
addNumbers(numList);
System.out.println(numList);  // [1, 2, 3]

List<Object> objList = new ArrayList<>();
addNumbers(objList);
System.out.println(objList);  // [1, 2, 3]

// List<? super Integer> からの読み取りは Object 型でしか受け取れない
List<? super Integer> superList = new ArrayList<Number>();
superList.add(42);          // 書き込みOK
Object obj = superList.get(0);  // 読み取りは Object 型
\`\`\`

### PECS原則（Producer Extends, Consumer Super）

ワイルドカードの使い分けは **PECS原則** に従います。

\`\`\`java
// Producer（データを取り出す側）→ extends を使う
public static <T> void copy(
    List<? extends T> source,   // データの提供元（読み取り）
    List<? super T> destination  // データの送り先（書き込み）
) {
    for (T item : source) {
        destination.add(item);
    }
}

List<Integer> integers = List.of(1, 2, 3);
List<Number> numbers = new ArrayList<>();
copy(integers, numbers);
System.out.println(numbers);  // [1, 2, 3]
\`\`\`

### ワイルドカードとジェネリクスメソッドの使い分け

\`\`\`java
// ワイルドカード版（型パラメータの名前が不要な場合に適する）
public static void printCollection(Collection<?> col) {
    for (Object o : col) {
        System.out.println(o);
    }
}

// ジェネリックメソッド版（型パラメータを複数箇所で参照する場合に適する）
public static <T> void addToCollection(T element, Collection<T> col) {
    col.add(element);
}

// 複数の引数で同じ型を要求する場合はジェネリックメソッドが必要
public static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}
\`\`\`

> **試験ポイント**: \`List<Object>\` と \`List<?>\` は異なります。\`List<Object>\` には \`Object\` 型の要素を追加できますが、\`List<String>\` を代入できません。\`List<?>\` にはどんなジェネリクス型の \`List\` も代入できますが、\`null\` 以外の要素を追加できません。`,
    },
    {
      id: "16-5",
      title: "型消去とジェネリクスの制約",
      content: `## 型消去とジェネリクスの制約

Javaのジェネリクスは **型消去（Type Erasure）** という仕組みで実装されています。
コンパイル後のバイトコードには型パラメータの情報が残らないため、いくつかの制約が生じます。

### 型消去の仕組み

コンパイラは型パラメータを消去し、必要に応じてキャストを挿入します。

\`\`\`java
// コンパイル前（ソースコード）
List<String> list = new ArrayList<>();
list.add("Hello");
String s = list.get(0);

// コンパイル後（型消去の結果、概念的にはこうなる）
List list = new ArrayList();
list.add("Hello");
String s = (String) list.get(0);  // コンパイラがキャストを挿入
\`\`\`

\`\`\`java
// 境界型パラメータがある場合
public class NumberBox<T extends Number> {
    private T value;
    public T getValue() { return value; }
}

// 型消去後（T は Number に置換される）
public class NumberBox {
    private Number value;
    public Number getValue() { return value; }
}
\`\`\`

### ジェネリクスの制約

型消去により、以下のことはできません。

\`\`\`java
public class GenericRestrictions<T> {

    // 制約1: 型パラメータでインスタンスを生成できない
    // T obj = new T();  // コンパイルエラー

    // 制約2: 型パラメータの配列を生成できない
    // T[] array = new T[10];  // コンパイルエラー

    // 制約3: instanceof で型パラメータを使えない
    public void check(Object obj) {
        // if (obj instanceof T) { }  // コンパイルエラー
        // ワイルドカードなら可能
        if (obj instanceof List<?>) {  // OK
            System.out.println("List です");
        }
    }

    // 制約4: static フィールドやメソッドで型パラメータを使えない
    // static T staticField;  // コンパイルエラー
    // static T staticMethod() { }  // コンパイルエラー
    // ※ static ジェネリックメソッドは独自の型パラメータなら可能
    static <U> U staticGenericMethod(U item) { return item; }  // OK

    // 制約5: プリミティブ型を型パラメータに使えない
    // Box<int> intBox = new Box<>();  // コンパイルエラー
    // Box<Integer> intBox = new Box<>();  // OK（ラッパークラスを使う）
}
\`\`\`

### ジェネリクスと配列の非互換性

\`\`\`java
// 配列は共変（covariant）だが、ジェネリクスは不変（invariant）
Object[] objArray = new String[3];  // OK（配列は共変）
objArray[0] = "Hello";              // OK
// objArray[1] = 42;                // ArrayStoreException（実行時エラー）

// ジェネリクスは不変
// List<Object> objList = new ArrayList<String>();  // コンパイルエラー
List<? extends Object> wildList = new ArrayList<String>();  // ワイルドカードで対応

// ジェネリック型の配列は作成できない
// List<String>[] array = new List<String>[3];  // コンパイルエラー
// ただし、Raw型やワイルドカードの配列は作成可能
List<?>[] wildcardArray = new List<?>[3];  // OK
\`\`\`

### 型消去とオーバーロード

型消去により同じ型になるメソッドはオーバーロードできません。

\`\`\`java
public class OverloadProblem {
    // 型消去後、両方とも process(List list) になるためオーバーロードできない
    // public void process(List<String> list) { }  // コンパイルエラー
    // public void process(List<Integer> list) { }  // コンパイルエラー

    // 別の名前を使うか、メソッドの引数を変える必要がある
    public void processStrings(List<String> list) { }
    public void processIntegers(List<Integer> list) { }
}
\`\`\`

### ブリッジメソッド

型消去によりジェネリクスの型情報が失われる際、コンパイラは必要に応じてブリッジメソッドを生成します。

\`\`\`java
public interface Converter<T> {
    T convert(String input);
}

public class IntConverter implements Converter<Integer> {
    @Override
    public Integer convert(String input) {
        return Integer.parseInt(input);
    }

    // コンパイラが自動生成するブリッジメソッド（概念的）:
    // public Object convert(String input) {
    //     return convert(input);  // Integer版を呼び出す
    // }
}
\`\`\`

### リフレクションでの型パラメータ取得

型消去により実行時には型パラメータの情報は失われますが、
フィールドやメソッドの宣言に含まれるジェネリクス情報はリフレクションで取得できます。

\`\`\`java
import java.lang.reflect.*;

public class ReflectionDemo {
    private List<String> stringList;

    public static void main(String[] args) throws Exception {
        Field field = ReflectionDemo.class.getDeclaredField("stringList");
        Type type = field.getGenericType();

        if (type instanceof ParameterizedType pt) {
            System.out.println(pt.getActualTypeArguments()[0]);
            // 出力: class java.lang.String
        }
    }
}
\`\`\`

> **試験ポイント**: 型消去により、\`List<String>\` と \`List<Integer>\` は実行時には同じ \`List\` 型です。\`instanceof\` でジェネリクスの型パラメータを判定することはできません（\`obj instanceof List<?>\` は可能）。`,
    },
  ],
};
