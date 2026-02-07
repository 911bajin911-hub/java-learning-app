import { Exercise } from "@/types/exercise";

export const chapter16Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "16-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<String> strings = new ArrayList<>();\nstrings.add(\"Hello\");\nList raw = strings;\nraw.add(42);\nSystem.out.println(strings.size());\n```",
    options: [
      "コンパイルエラー",
      "1",
      "2",
      "ClassCastException が発生",
    ],
    correctIndexes: [2],
    explanation:
      "raw型（型パラメータなし）のListを使うと、型安全性のチェックが行われず、コンパイル時に警告は出ますがエラーにはなりません。raw.add(42) はコンパイルが通り、整数42がリストに追加されます。この時点ではClassCastExceptionは発生しません（要素をStringとして取り出そうとしたときに初めて発生します）。sizeは2になります。型消去により実行時にはジェネリクスの型情報は存在しないためです。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-2",
    question:
      "次のメソッド宣言のうち、コンパイルエラーになるものはどれですか？（すべて選択）",
    options: [
      "public <T> void print(T item) { }",
      "public <T extends Number> double sum(List<T> list) { }",
      "public <T super Integer> void add(T item) { }",
      "public <T extends Comparable<T>> T max(T a, T b) { }",
    ],
    correctIndexes: [2],
    explanation:
      "型パラメータの境界には `extends` のみ使用でき、`super` は使用できません。`super` はワイルドカード（`? super Integer`）でのみ使用可能です。選択肢1は基本的なジェネリクスメソッド、選択肢2は上限境界付き型パラメータ、選択肢4はComparableを実装する型に制限した型パラメータで、いずれも正しい構文です。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-3",
    question:
      "PECS（Producer Extends, Consumer Super）の原則について正しいものはどれですか？",
    options: [
      "データを読み取るときは <? super T> を使う",
      "データを書き込むときは <? extends T> を使う",
      "データを読み取るときは <? extends T>、書き込むときは <? super T> を使う",
      "どちらの場合も <? extends T> を使うべき",
    ],
    correctIndexes: [2],
    explanation:
      "PECS原則は「Producer（データを提供する側）には extends、Consumer（データを受け取る側）には super を使う」という指針です。`<? extends T>` は上限境界ワイルドカードで、T型またはそのサブクラスの要素を読み取れますが、null以外の追加はできません。`<? super T>` は下限境界ワイルドカードで、T型の要素を安全に追加できますが、取り出すとObject型になります。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-4",
    question:
      "型消去（Type Erasure）について正しい説明はどれですか？（すべて選択）",
    options: [
      "コンパイル後、ジェネリクスの型パラメータは消去される",
      "List<String> と List<Integer> は実行時に異なるクラスとして扱われる",
      "<T extends Number> の場合、TはNumberに置き換えられる",
      "instanceof で型パラメータを使用できない",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "Javaのジェネリクスは型消去によって実装されています。コンパイル時に型チェックが行われた後、型パラメータ情報は消去されます。境界なしの型パラメータはObjectに、`<T extends Number>` のような境界付き型パラメータはNumberに置き換えられます。実行時にはList<String>とList<Integer>は同じList.classです。そのため `obj instanceof List<String>` のような記述はコンパイルエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-5",
    question:
      "次のコードのうち、コンパイルが通るものはどれですか？（すべて選択）",
    options: [
      "List<?> list = new ArrayList<String>();",
      "List<? extends Number> nums = new ArrayList<Integer>();",
      "List<Object> objs = new ArrayList<String>();",
      "List<? super Integer> ints = new ArrayList<Number>();",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "選択肢3はコンパイルエラーです。`List<String>` は `List<Object>` のサブタイプではありません（ジェネリクスは不変）。選択肢1は非境界ワイルドカードで任意のList型を受け入れます。選択肢2はIntegerがNumberのサブクラスなので上限境界に適合します。選択肢4はNumberがIntegerのスーパークラスなので下限境界に適合します。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<Integer> ints = new ArrayList<>();\nints.add(1);\nints.add(2);\nints.add(3);\nList<? extends Number> nums = ints;\nnums.add(null);\nSystem.out.println(nums.size());\nnums.add(4); // この行について\n```",
    options: [
      "4を出力後、コンパイルエラー",
      "3を出力後、4が追加される",
      "コンパイルエラー（nums.add(4)の行）",
      "3を出力後、UnsupportedOperationExceptionが発生",
    ],
    correctIndexes: [2],
    explanation:
      "`List<? extends Number>` は上限境界ワイルドカードのため、null以外の要素を追加することはできません。コンパイラは具体的な型が何であるか分からないため、型安全性を保証できないからです。`nums.add(null)` はnullはあらゆる参照型に代入可能なので許可されますが、`nums.add(4)` はコンパイルエラーになります。これはPECS原則の「extendsは読み取り専用」に該当します。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-7",
    question:
      "次のジェネリクスクラスの宣言のうち、正しいものはどれですか？（すべて選択）",
    options: [
      "class Box<T> { T item; }",
      "class Pair<K, V> { K key; V value; }",
      "class NumBox<T extends Number & Comparable<T>> { T num; }",
      "class Multi<T extends Serializable & Cloneable & Comparable<T>> { T data; }",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "すべて正しい宣言です。型パラメータには複数の境界を `&` で指定できます（交差型境界）。ただし、クラス型の境界は最大1つで、最初に記述する必要があります。インターフェース型は複数指定可能です。選択肢3は `Number`（クラス）と `Comparable<T>`（インターフェース）の交差型境界、選択肢4は `Serializable`、`Cloneable`、`Comparable<T>` すべてインターフェースなので有効です。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-8",
    question:
      "次のコードのうち、コンパイルエラーになるものはどれですか？（すべて選択）\n```java\npublic class GenericTest {\n    public static <T> T createInstance() {\n        return new T();          // (1)\n    }\n    public static <T> T[] createArray(int size) {\n        return new T[size];      // (2)\n    }\n    public static <T> boolean checkType(Object obj) {\n        return obj instanceof T; // (3)\n    }\n    public static <T> List<T> createList() {\n        return new ArrayList<T>(); // (4)\n    }\n}\n```",
    options: [
      "(1)のみ",
      "(1)と(2)のみ",
      "(1)、(2)、(3)",
      "すべてコンパイルエラー",
    ],
    correctIndexes: [2],
    explanation:
      "型消去により、(1) `new T()` は実行時にT型が不明なためコンパイルエラーです。(2) `new T[size]` もジェネリック型の配列は直接生成できないためコンパイルエラーです。(3) `instanceof T` も実行時にT型が消去されているためコンパイルエラーです。(4) `new ArrayList<T>()` はコンパイルが通ります。ArrayListのコンストラクタは型パラメータに依存しないためです（型消去後は単にnew ArrayList()になります）。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-9",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<? super Integer> list = new ArrayList<Number>();\nlist.add(1);\nlist.add(2);\nObject obj = list.get(0);\nSystem.out.println(obj.getClass().getName());\n```",
    options: [
      "java.lang.Integer",
      "java.lang.Number",
      "java.lang.Object",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "`List<? super Integer>` はIntegerのスーパータイプ（Integer, Number, Object）のリストを参照できます。Integer値を安全に追加でき、取り出すとObject型として参照されます。しかし実行時のオブジェクトの実際の型はIntegerです（オートボクシングによりint→Integer）。`getClass()` は実際のランタイム型を返すため、java.lang.Integerが出力されます。コンパイル時の型と実行時の型の違いを理解することが重要です。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-10",
    question:
      "次のジェネリクスメソッドについて正しい説明はどれですか？\n```java\npublic static <T extends Comparable<? super T>> void sort(List<T> list) { }\n```",
    options: [
      "TはComparable<T>を実装する型に限定される",
      "TはComparableを実装する型、またはその親クラスがComparableを実装する型に限定される",
      "このシグネチャはCollections.sort()の実際のシグネチャと同等である",
      "選択肢2と3の両方が正しい",
    ],
    correctIndexes: [3],
    explanation:
      "`<T extends Comparable<? super T>>` は、T自身がComparableを実装するか、Tの親クラスがComparableを実装していれば型パラメータの条件を満たします。例えば、ParentクラスがComparable<Parent>を実装し、ChildクラスがParentを継承する場合、ChildはComparable<Parent>（つまりComparable<? super Child>）を満たすため使用できます。これはCollections.sort()の実際のシグネチャと同等で、Java認定試験Goldレベルの重要なパターンです。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-11",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nclass Container<T> {\n    static int count = 0;\n    Container() { count++; }\n}\n\nContainer<String> c1 = new Container<>();\nContainer<Integer> c2 = new Container<>();\nSystem.out.println(Container.count);\n```",
    options: ["0", "1", "2", "コンパイルエラー"],
    correctIndexes: [2],
    explanation:
      "型消去により、`Container<String>` と `Container<Integer>` は実行時に同じ `Container` クラスです。staticフィールドはクラスレベルで共有されるため、異なる型パラメータで生成されたインスタンスも同じstaticフィールドを参照します。2つのインスタンスが生成されたので、countは2になります。これはジェネリクスとstatic変数の重要な相互作用です。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-12",
    question:
      "再帰的型境界（Recursive Type Bound）の例として、次のコードの目的は何ですか？\n```java\npublic class Enum<E extends Enum<E>> { }\n```",
    options: [
      "無限再帰を引き起こしコンパイルエラーになる",
      "E型が自身のEnum型を参照することで型安全な自己参照を実現する",
      "Enumクラスのサブクラスを禁止する",
      "ジェネリクスの型消去を回避するためのパターン",
    ],
    correctIndexes: [1],
    explanation:
      "これはJavaのjava.lang.Enumの実際の宣言です。再帰的型境界 `E extends Enum<E>` により、列挙型が自身の型を型パラメータとして使用できます。例えば `enum Color extends Enum<Color>` のようになり、compareTo()やname()が正しい型を返すことが保証されます。無限再帰にはならず、型パラメータの境界としてのみ使用されます。これはJava認定試験Gold向けの上級トピックです。",
  },
  {
    type: "multiple_choice",
    id: "16-mc-13",
    question:
      "次のメソッドオーバーロードのうち、コンパイルエラーになるのはどれですか？\n```java\npublic class Overload {\n    public void process(List<String> list) { }  // (1)\n    public void process(List<Integer> list) { }  // (2)\n}\n```",
    options: [
      "(1)のみコンパイルが通る",
      "(2)のみコンパイルが通る",
      "両方コンパイルが通る",
      "両方をクラスに定義するとコンパイルエラーになる",
    ],
    correctIndexes: [3],
    explanation:
      "型消去により、`List<String>` と `List<Integer>` は実行時に同じ `List` 型になります。そのため、これら2つのメソッドは型消去後に同じシグネチャ `process(List list)` になってしまい、コンパイラが区別できません。これは「型消去の衝突」と呼ばれ、コンパイルエラーになります。解決策としてはメソッド名を変えるか、引数の型を変えるかのいずれかが必要です。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-1",
    description:
      "ジェネリクスメソッドを使って、配列の最大値を返すメソッドを完成させてください。",
    code: `public class Util {
    public static <T ____ Comparable<T>> T findMax(T[] array) {
        T max = array[0];
        for (T item : array) {
            if (item.____(max) > 0) {
                max = item;
            }
        }
        return max;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["extends"] },
      { id: "b2", acceptedAnswers: ["compareTo"] },
    ],
    explanation:
      "型パラメータに `extends Comparable<T>` という上限境界を指定することで、`compareTo()` メソッドが使えることが保証されます。`extends` はインターフェースの場合も使います（`implements` ではない点に注意）。`compareTo()` は自然順序付けに基づく比較メソッドで、正の値は「thisの方が大きい」ことを意味します。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-2",
    description:
      "ワイルドカードを使ったメソッドのシグネチャを完成させてください。このメソッドはNumber型またはそのサブクラスのリストの合計を計算します。",
    code: `public static double sumOfList(List<____ ____ Number> list) {
    double sum = 0.0;
    for (Number n : list) {
        sum += n.doubleValue();
    }
    return sum;
}

// 使用例:
// sumOfList(List.of(1, 2, 3));         // OK
// sumOfList(List.of(1.5, 2.5, 3.5));   // OK`,
    blanks: [
      { id: "b1", acceptedAnswers: ["?"] },
      { id: "b2", acceptedAnswers: ["extends"] },
    ],
    explanation:
      "`<? extends Number>` は上限境界ワイルドカードで、Number型またはそのサブクラス（Integer, Double, Longなど）を受け入れます。このメソッドはリストからデータを読み取る（Producer）だけなので、PECS原則に従い `extends` を使います。`Number` クラスの `doubleValue()` メソッドで各要素をdoubleに変換しています。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-3",
    description:
      "ジェネリッククラスを定義するコードを完成させてください。このクラスは2つの異なる型の値をペアとして保持します。",
    code: `public class Pair<____, ____> {
    private K key;
    private V value;

    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    public K getKey()   { return key; }
    public V getValue() { return value; }
}

// 使用例:
// Pair<String, Integer> p = new ____<>("name", 42);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["K"] },
      { id: "b2", acceptedAnswers: ["V"] },
      { id: "b3", acceptedAnswers: ["Pair<>", "Pair"] },
    ],
    explanation:
      "ジェネリッククラスでは `<K, V>` のように複数の型パラメータを宣言できます。慣例として、Kはキー（Key）、Vは値（Value）を表します。他の一般的な型パラメータ名にはT（Type）、E（Element）、R（Return）、N（Number）があります。Java 7以降のダイヤモンド演算子（`<>`）により、コンストラクタ呼び出し時に型パラメータを省略できます。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-4",
    description:
      "ジェネリクスメソッドで型安全なキャストを行うヘルパーメソッドを完成させてください。",
    code: `public class TypeSafe {
    // ジェネリクスメソッドの宣言
    public static <____> T safeCast(Object obj, ____<T> clazz) {
        if (clazz.____(obj)) {
            return clazz.cast(obj);
        }
        return null;
    }
}

// 使用例:
// String s = TypeSafe.safeCast(obj, String.class);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["T"] },
      { id: "b2", acceptedAnswers: ["Class"] },
      { id: "b3", acceptedAnswers: ["isInstance"] },
    ],
    explanation:
      "型消去によりジェネリクスでは実行時にT型を直接使えないため、`Class<T>` オブジェクトを引数として受け取る「型トークン」パターンを使います。`Class.isInstance()` は `instanceof` の動的版で、指定されたオブジェクトがこのクラスのインスタンスかを判定します。`Class.cast()` は型安全なキャストを行い、キャストできない場合は `ClassCastException` をスローします。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-5",
    description:
      "複数の上限境界を持つジェネリクスメソッドを完成させてください。T型はNumberのサブクラスかつComparableを実装している必要があります。",
    code: `public class BoundedUtil {
    // T は Number のサブクラスかつ Comparable を実装
    public static <T extends Number ____ Comparable<T>> T findMin(List<T> list) {
        T min = list.get(0);
        for (T item : list) {
            if (item.compareTo(min) ____ 0) {
                min = item;
            }
        }
        // Number のメソッドで double に変換して表示
        System.out.println("最小値(double): " + min.____());
        return min;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["&"] },
      { id: "b2", acceptedAnswers: ["<"] },
      { id: "b3", acceptedAnswers: ["doubleValue"] },
    ],
    explanation:
      "複数の型境界は `&` で区切って指定します。`<T extends Number & Comparable<T>>` はTがNumberのサブクラスでありかつComparable<T>を実装していることを要求します。クラス型（Number）はインターフェース型（Comparable）より前に記述する必要があります。これによりNumberの `doubleValue()` とComparableの `compareTo()` の両方が利用可能になります。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-6",
    description:
      "ワイルドカードキャプチャを利用したヘルパーメソッドのパターンを完成させてください。",
    code: `public class WildcardHelper {
    // ワイルドカード版（public API）
    public static void swap(List____> list, int i, int j) {
        swapHelper(list, i, j);
    }

    // キャプチャヘルパー（private）
    private static <____> void swapHelper(List<T> list, int i, int j) {
        T temp = list.____(i);
        list.set(i, list.get(j));
        list.set(j, temp);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["<?>", "<? >"] },
      { id: "b2", acceptedAnswers: ["T"] },
      { id: "b3", acceptedAnswers: ["get"] },
    ],
    explanation:
      "ワイルドカード `<?>` を使ったリストに対しては、null以外の要素を追加できません。しかしヘルパーメソッドでワイルドカードを具体的な型パラメータ `<T>` としてキャプチャすることで、型安全な操作が可能になります。このパターンは「ワイルドカードキャプチャ」と呼ばれ、公開APIではワイルドカードを使いつつ、内部ではジェネリクスメソッドで実装する手法です。",
  },
  {
    type: "fill_in_blank",
    id: "16-fb-7",
    description:
      "ジェネリクスインターフェースを実装するクラスのパターンを完成させてください。",
    code: `// ジェネリクスインターフェース
interface Converter<F, T> {
    T convert(F from);
}

// 具体的な型を指定して実装
class StringToInteger implements Converter<____, ____> {
    @Override
    public ____ convert(String from) {
        return Integer.parseInt(from);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["String"] },
      { id: "b2", acceptedAnswers: ["Integer"] },
      { id: "b3", acceptedAnswers: ["Integer"] },
    ],
    explanation:
      "ジェネリクスインターフェースを実装する際、型パラメータに具体的な型を指定できます。`Converter<String, Integer>` とすることで、FがString、TがIntegerに確定し、`convert()` メソッドのシグネチャは `Integer convert(String from)` になります。型パラメータを具体化せずに継承することも可能で、その場合は `class GenericConverter<F, T> implements Converter<F, T>` のように型パラメータを引き継ぎます。",
  },
  {
    type: "code_writing",
    id: "16-cw-1",
    description:
      "ジェネリクスを使って、任意の型のスタック（LIFO）を実装してください。以下のメソッドを持つこと：\n1. push(T item) - 要素を追加\n2. pop() - 最後に追加した要素を取り出して返す（空の場合はnullを返す）\n3. peek() - 最後に追加した要素を参照する（取り出さない）\n4. isEmpty() - スタックが空かどうかを返す",
    starterCode: `import java.util.ArrayList;
import java.util.List;

public class GenericStack<T> {
    // ここにコードを書いてください

}`,
    expectedOutput: "peek: 30\npop: 30\npop: 20\nisEmpty: false",
    keywords: ["ArrayList", "List", "size", "remove", "get"],
    sampleAnswer: `import java.util.ArrayList;
import java.util.List;

public class GenericStack<T> {
    private List<T> stack = new ArrayList<>();

    public void push(T item) {
        stack.add(item);
    }

    public T pop() {
        if (isEmpty()) return null;
        return stack.remove(stack.size() - 1);
    }

    public T peek() {
        if (isEmpty()) return null;
        return stack.get(stack.size() - 1);
    }

    public boolean isEmpty() {
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        GenericStack<Integer> s = new GenericStack<>();
        s.push(10);
        s.push(20);
        s.push(30);
        System.out.println("peek: " + s.peek());
        System.out.println("pop: " + s.pop());
        System.out.println("pop: " + s.pop());
        System.out.println("isEmpty: " + s.isEmpty());
    }
}`,
    explanation:
      "ジェネリッククラス `GenericStack<T>` は型パラメータTにより任意の型で使用できます。内部的にはArrayListを使ってスタック操作を実現しています。型パラメータにより、`GenericStack<Integer>`、`GenericStack<String>` など型安全なスタックを作成できます。pop()とpeek()でnullを返す設計は簡易的なもので、実務ではOptionalを返すか例外をスローする設計も検討されます。",
  },
  {
    type: "code_writing",
    id: "16-cw-2",
    description:
      "上限境界ワイルドカード（? extends）と下限境界ワイルドカード（? super）の両方を使ったユーティリティメソッドを作成してください。srcリストからdstリストに要素をコピーするcopyメソッドを実装すること。srcは読み取り専用（extends）、dstは書き込み専用（super）として扱うこと。",
    starterCode: `import java.util.*;

public class WildcardDemo {
    // ここにcopyメソッドを書いてください

    public static void main(String[] args) {
        List<Integer> src = List.of(1, 2, 3);
        List<Number> dst = new ArrayList<>();
        copy(src, dst);
        System.out.println(dst);
    }
}`,
    expectedOutput: "[1, 2, 3]",
    keywords: ["extends", "super", "List"],
    sampleAnswer: `import java.util.*;

public class WildcardDemo {
    public static <T> void copy(List<? extends T> src, List<? super T> dst) {
        for (T item : src) {
            dst.add(item);
        }
    }

    public static void main(String[] args) {
        List<Integer> src = List.of(1, 2, 3);
        List<Number> dst = new ArrayList<>();
        copy(src, dst);
        System.out.println(dst);
    }
}`,
    explanation:
      "このメソッドはPECS原則の典型的な適用例です。`src` パラメータはデータを提供する（Producer）ので `<? extends T>` を使い、`dst` パラメータはデータを受け取る（Consumer）ので `<? super T>` を使います。これにより、`List<Integer>` から `List<Number>` へのコピーのように、型階層の異なるリスト間でも安全にコピーが可能になります。java.util.Collections.copy() も同様のシグネチャで定義されています。",
  },
  {
    type: "code_writing",
    id: "16-cw-3",
    description:
      "ジェネリクスを使った型安全な不変（イミュータブル）タプルクラスを実装してください。以下の要件を満たすこと：\n1. Triple<A, B, C> クラスで3つの異なる型の値を保持する\n2. getFirst(), getSecond(), getThird() メソッドを提供\n3. staticファクトリメソッド of(A a, B b, C c) を提供\n4. toString() をオーバーライドする\n5. 使用例で String, Integer, Boolean のTripleを作成",
    starterCode: `public class Triple<A, B, C> {
    // ここにコードを書いてください

}`,
    expectedOutput: "(Hello, 42, true)\nHello\n42\ntrue",
    keywords: ["final", "static", "Triple"],
    sampleAnswer: `public class Triple<A, B, C> {
    private final A first;
    private final B second;
    private final C third;

    private Triple(A first, B second, C third) {
        this.first = first;
        this.second = second;
        this.third = third;
    }

    public static <A, B, C> Triple<A, B, C> of(A a, B b, C c) {
        return new Triple<>(a, b, c);
    }

    public A getFirst()  { return first; }
    public B getSecond() { return second; }
    public C getThird()  { return third; }

    @Override
    public String toString() {
        return "(" + first + ", " + second + ", " + third + ")";
    }

    public static void main(String[] args) {
        Triple<String, Integer, Boolean> t = Triple.of("Hello", 42, true);
        System.out.println(t);
        System.out.println(t.getFirst());
        System.out.println(t.getSecond());
        System.out.println(t.getThird());
    }
}`,
    explanation:
      "ジェネリッククラスは複数の型パラメータを持つことができ、各パラメータは異なる型を表します。staticファクトリメソッドではメソッドレベルの型パラメータ `<A, B, C>` を宣言する必要があります（staticメソッドはクラスの型パラメータにアクセスできないため）。フィールドをfinalにしコンストラクタをprivateにすることで、イミュータブルなオブジェクトを実現しています。ダイヤモンド演算子 `<>` により型推論が行われます。",
  },
  {
    type: "code_writing",
    id: "16-cw-4",
    description:
      "ジェネリクスの型境界とワイルドカードを活用して、異なる型のコレクション間で要素を安全に変換・転送するユーティリティクラスを作成してください。以下のメソッドを実装すること：\n1. <T> List<T> filter(List<T> list, Predicate<? super T> predicate) - 条件に一致する要素のみのリストを返す\n2. <T, R> List<R> map(List<T> list, Function<? super T, ? extends R> mapper) - 各要素を変換したリストを返す\n3. <T extends Comparable<? super T>> T findMax(List<? extends T> list) - 最大値を返す",
    starterCode: `import java.util.*;
import java.util.function.*;

public class GenericUtils {
    // ここにコードを書いてください

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> evens = filter(nums, n -> n % 2 == 0);
        System.out.println("偶数: " + evens);

        List<String> strings = map(nums, n -> "No." + n);
        System.out.println("変換: " + strings);

        Integer max = findMax(nums);
        System.out.println("最大: " + max);
    }
}`,
    expectedOutput: "偶数: [2, 4, 6]\n変換: [No.1, No.2, No.3, No.4, No.5, No.6]\n最大: 6",
    keywords: ["extends", "super", "Predicate", "Function", "Comparable"],
    sampleAnswer: `import java.util.*;
import java.util.function.*;

public class GenericUtils {
    public static <T> List<T> filter(List<T> list, Predicate<? super T> predicate) {
        List<T> result = new ArrayList<>();
        for (T item : list) {
            if (predicate.test(item)) {
                result.add(item);
            }
        }
        return result;
    }

    public static <T, R> List<R> map(List<T> list, Function<? super T, ? extends R> mapper) {
        List<R> result = new ArrayList<>();
        for (T item : list) {
            result.add(mapper.apply(item));
        }
        return result;
    }

    public static <T extends Comparable<? super T>> T findMax(List<? extends T> list) {
        T max = list.get(0);
        for (T item : list) {
            if (item.compareTo(max) > 0) {
                max = item;
            }
        }
        return max;
    }

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> evens = filter(nums, n -> n % 2 == 0);
        System.out.println("偶数: " + evens);

        List<String> strings = map(nums, n -> "No." + n);
        System.out.println("変換: " + strings);

        Integer max = findMax(nums);
        System.out.println("最大: " + max);
    }
}`,
    explanation:
      "filter()の `Predicate<? super T>` はTまたはTの親クラスの条件を受け入れます（反変性）。map()の `Function<? super T, ? extends R>` は引数で反変、戻り値で共変を使うPECS原則の完全な例です。findMax()の `<T extends Comparable<? super T>>` は自身または親クラスでComparableを実装する型を受け入れ、`List<? extends T>` でTのサブクラスのリストも受け入れます。これらはjava.util.stream.Streamの実装パターンと同等です。",
  },
  {
    type: "code_writing",
    id: "16-cw-5",
    description:
      "型トークンパターンを使った型安全なヘテロジニアスコンテナを実装してください。異なる型の値をClass<T>をキーにして格納・取得できるTypeSafeMapクラスを作成すること。以下のメソッドを実装：\n1. <T> void put(Class<T> type, T instance) - 型と値を格納\n2. <T> T get(Class<T> type) - 型安全に値を取得\n3. Effective Java項目33の「型安全異種コンテナ」パターンに基づくこと",
    starterCode: `import java.util.*;

public class TypeSafeMap {
    // ここにコードを書いてください

    public static void main(String[] args) {
        TypeSafeMap container = new TypeSafeMap();
        container.put(String.class, "Hello");
        container.put(Integer.class, 42);
        container.put(Boolean.class, true);

        String s = container.get(String.class);
        Integer i = container.get(Integer.class);
        Boolean b = container.get(Boolean.class);

        System.out.println(s + " " + i + " " + b);
    }
}`,
    expectedOutput: "Hello 42 true",
    keywords: ["Class", "Map", "cast", "HashMap"],
    sampleAnswer: `import java.util.*;

public class TypeSafeMap {
    private Map<Class<?>, Object> map = new HashMap<>();

    public <T> void put(Class<T> type, T instance) {
        map.put(Objects.requireNonNull(type), type.cast(instance));
    }

    public <T> T get(Class<T> type) {
        return type.cast(map.get(type));
    }

    public static void main(String[] args) {
        TypeSafeMap container = new TypeSafeMap();
        container.put(String.class, "Hello");
        container.put(Integer.class, 42);
        container.put(Boolean.class, true);

        String s = container.get(String.class);
        Integer i = container.get(Integer.class);
        Boolean b = container.get(Boolean.class);

        System.out.println(s + " " + i + " " + b);
    }
}`,
    explanation:
      "型安全異種コンテナ（Typesafe Heterogeneous Container）はEffective Javaで紹介されたパターンです。内部的には `Map<Class<?>, Object>` を使い、型の情報はキーの `Class<T>` で保持します。`put()` では `type.cast(instance)` で型チェックを行い、不正な型の値が格納されないようにします。`get()` では `type.cast()` で型安全にキャストを行います。型消去があってもClass<T>オブジェクトは実行時に型情報を保持しているため、このパターンが可能です。",
  },
];
