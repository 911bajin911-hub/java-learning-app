import { Exercise } from "@/types/exercise";

export const chapter15Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "15-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<String> list = new ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nlist.add(\"C\");\nlist.add(1, \"X\");\nSystem.out.println(list);\n```",
    options: [
      "[A, X, B, C]",
      "[X, A, B, C]",
      "[A, B, X, C]",
      "[A, B, C, X]",
    ],
    correctIndexes: [0],
    explanation:
      "`list.add(1, \"X\")` はインデックス1の位置に要素を挿入します。既存の要素はシフトされるため、結果は [A, X, B, C] になります。`add(index, element)` はListインターフェース固有のメソッドで、指定位置に要素を挿入し、後続の要素を右にシフトします。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-2",
    question:
      "HashSetの特徴として正しいものをすべて選びなさい。",
    options: [
      "要素の重複を許容しない",
      "挿入順序が保証される",
      "null要素を1つ格納できる",
      "スレッドセーフである",
    ],
    correctIndexes: [0, 2],
    explanation:
      "HashSetは重複を許容せず（equalsとhashCodeに基づく）、null要素を1つだけ格納できます。挿入順序は保証されません（順序が必要な場合はLinkedHashSetを使用）。スレッドセーフではありません（スレッドセーフが必要な場合はConcurrentHashSetまたはCollections.synchronizedSetを使用）。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nMap<String, Integer> map = new HashMap<>();\nmap.put(\"a\", 1);\nmap.put(\"b\", 2);\nmap.put(\"a\", 3);\nSystem.out.println(map.size() + \" \" + map.get(\"a\"));\n```",
    options: ["3 3", "2 3", "3 1", "2 1"],
    correctIndexes: [1],
    explanation:
      "HashMapでは同じキーで `put()` を呼び出すと、値が上書きされます。キー\"a\"は最初に値1で格納され、その後値3で上書きされます。異なるキーは\"a\"と\"b\"の2つだけなので、`size()` は2です。`get(\"a\")` は最後に設定された値3を返します。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-4",
    question:
      "次のコードを実行するとどうなりますか？\n```java\nList<String> list = List.of(\"A\", \"B\", \"C\");\nlist.add(\"D\");\nSystem.out.println(list);\n```",
    options: [
      "[A, B, C, D]",
      "UnsupportedOperationException が発生",
      "コンパイルエラー",
      "[A, B, C]",
    ],
    correctIndexes: [1],
    explanation:
      "`List.of()` は不変（イミュータブル）なリストを返します。不変リストに対して `add()`、`remove()`、`set()` などの変更操作を行うと `UnsupportedOperationException` がスローされます。Java 9以降で導入されたファクトリメソッド `List.of()`、`Set.of()`、`Map.of()` はすべて不変コレクションを返します。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-5",
    question:
      "Comparable と Comparator の違いについて正しい説明はどれですか？（すべて選択）",
    options: [
      "Comparable は java.lang パッケージに属する",
      "Comparator は compare() メソッドを定義する",
      "Comparable は compareTo() メソッドを定義する",
      "1つのクラスに複数の Comparable を実装できる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Comparableはjava.langパッケージに属し、`compareTo(T o)` メソッドを1つ定義します。Comparatorはjava.utilパッケージに属し、`compare(T o1, T o2)` メソッドを定義します。1つのクラスにはComparableを1つしか実装できませんが（自然順序付け）、Comparatorは外部から複数の異なるソート基準を提供できます。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLinkedList<String> list = new LinkedList<>();\nlist.add(\"B\");\nlist.addFirst(\"A\");\nlist.addLast(\"C\");\nlist.offer(\"D\");\nSystem.out.println(list.peek() + \" \" + list.pollLast());\nSystem.out.println(list);\n```",
    options: [
      "A D と [A, B, C]",
      "A D と [B, C]",
      "D A と [A, B, C]",
      "A C と [A, B, D]",
    ],
    correctIndexes: [0],
    explanation:
      "LinkedListはListインターフェースとDequeインターフェースの両方を実装しています。`addFirst(\"A\")` は先頭に追加、`addLast(\"C\")` は末尾に追加、`offer(\"D\")` も末尾に追加します。リストは [A, B, C, D] です。`peek()` は先頭要素を取り出さずに返す（A）、`pollLast()` は末尾要素を取り出して返す（D）ので、残りは [A, B, C] です。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-7",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nTreeSet<String> set = new TreeSet<>();\nset.add(\"Banana\");\nset.add(\"Apple\");\nset.add(\"Cherry\");\nset.add(\"apple\");\nSystem.out.println(set);\n```",
    options: [
      "[Apple, Banana, Cherry, apple]",
      "[apple, Apple, Banana, Cherry]",
      "[Apple, apple, Banana, Cherry]",
      "[Apple, Banana, Cherry]",
    ],
    correctIndexes: [0],
    explanation:
      "TreeSetは自然順序（Comparable）に基づいて要素をソートします。Stringの自然順序はUnicode値に基づくため、大文字（A=65）が小文字（a=97）より前に来ます。\"Apple\"と\"apple\"はequals()がfalseなので重複とみなされず、両方格納されます。結果は [Apple, Banana, Cherry, apple] となります。大文字小文字を無視したソートにはString.CASE_INSENSITIVE_ORDERを使います。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nMap<String, Integer> map = new HashMap<>();\nmap.put(\"x\", 10);\nmap.putIfAbsent(\"x\", 20);\nmap.putIfAbsent(\"y\", 30);\nmap.replace(\"x\", 40);\nmap.replace(\"z\", 50);\nSystem.out.println(map);\n```",
    options: [
      "{x=40, y=30}",
      "{x=20, y=30, z=50}",
      "{x=40, y=30, z=50}",
      "{x=10, y=30}",
    ],
    correctIndexes: [0],
    explanation:
      "`putIfAbsent(\"x\", 20)` はキー\"x\"が既に存在するため何もしません。`putIfAbsent(\"y\", 30)` はキー\"y\"が存在しないので追加されます。`replace(\"x\", 40)` はキー\"x\"の値を40に置き換えます。`replace(\"z\", 50)` はキー\"z\"が存在しないため何もしません（replaceは既存キーのみ更新）。結果は {x=40, y=30} です。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-9",
    question:
      "次のコードを実行するとどうなりますか？\n```java\nList<String> list = new ArrayList<>(List.of(\"A\", \"B\", \"C\", \"D\"));\nfor (String s : list) {\n    if (s.equals(\"B\")) {\n        list.remove(s);\n    }\n}\nSystem.out.println(list);\n```",
    options: [
      "[A, C, D]",
      "ConcurrentModificationException が発生",
      "[A, B, C, D]",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "拡張for文（for-each）の内部ではIteratorが使用されています。ループ中にリストの構造を直接変更すると、Iteratorが変更を検出し `ConcurrentModificationException` をスローします。安全に要素を削除するには `Iterator.remove()`、`List.removeIf()`、または通常のforループ（インデックスベース）を使用する必要があります。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nArrayDeque<Integer> deque = new ArrayDeque<>();\ndeque.push(1);\ndeque.push(2);\ndeque.push(3);\nSystem.out.println(deque.peek());\ndeque.pop();\nSystem.out.println(deque.size());\n```",
    options: ["1 と 2", "3 と 2", "3 と 3", "1 と 3"],
    correctIndexes: [1],
    explanation:
      "ArrayDequeをスタックとして使用する場合、`push()` は先頭に追加し、`pop()` と `peek()` は先頭から操作します（LIFO）。push(1), push(2), push(3) の後、先頭は3です。`peek()` は3を返し（要素は残る）、`pop()` は3を取り出すので、残りは [2, 1] で `size()` は2です。ArrayDequeはStackクラスより高速なスタック実装として推奨されています。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-11",
    question:
      "Collections.unmodifiableList() と List.of() の違いについて正しいものはどれですか？（すべて選択）",
    options: [
      "どちらも変更操作時にUnsupportedOperationExceptionをスローする",
      "Collections.unmodifiableList()は元のリストの変更が反映される",
      "List.of()はnull要素を許容しない",
      "Collections.unmodifiableList()はnull要素を許容しない",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "どちらも不変のビューを提供しますが動作が異なります。`Collections.unmodifiableList()` は元のリストのラッパーなので、元のリストが変更されると不変ビューにも反映されます。`List.of()` は独立した不変リストを作成し、null要素を許容しません（NullPointerExceptionがスローされます）。`Collections.unmodifiableList()` は元のリストにnullがあればそれを含みます。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-12",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nList<Integer> list = new ArrayList<>(List.of(3, 1, 4, 1, 5));\nCollections.sort(list);\nint idx = Collections.binarySearch(list, 4);\nSystem.out.println(idx);\n```",
    options: ["2", "3", "4", "-1"],
    correctIndexes: [1],
    explanation:
      "`Collections.sort()` でリストを昇順にソートすると [1, 1, 3, 4, 5] になります。`Collections.binarySearch()` はソート済みリストに対して二分探索を行い、要素のインデックスを返します。4はインデックス3にあるため、3が返されます。binarySearch()を使用する前にリストがソートされている必要があり、ソートされていない場合の結果は未定義です。",
  },
  {
    type: "multiple_choice",
    id: "15-mc-13",
    question:
      "HashMapのキーとしてカスタムクラスを使う場合、正しく動作するために必要なことはどれですか？（すべて選択）",
    options: [
      "equals() メソッドをオーバーライドする",
      "hashCode() メソッドをオーバーライドする",
      "toString() メソッドをオーバーライドする",
      "equals() が true を返すオブジェクト同士は同じ hashCode を返す必要がある",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "HashMapはhashCode()でバケットを決定し、equals()で同一キーかを判定します。equals()をオーバーライドする場合はhashCode()も必ずオーバーライドし、equals()がtrueの場合は同じhashCodeを返すようにする必要があります（hashCodeの契約）。toString()はHashMapの動作には影響しません。これを守らないとキーの検索や重複検出が正しく行われません。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-1",
    description:
      "Mapのエントリを反復処理するコードを完成させてください。",
    code: `Map<String, Integer> scores = new HashMap<>();
scores.put("Alice", 90);
scores.put("Bob", 85);

for (Map.____<String, Integer> entry : scores.____()) {
    System.out.println(entry.____() + ": " + entry.____());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Entry"] },
      { id: "b2", acceptedAnswers: ["entrySet"] },
      { id: "b3", acceptedAnswers: ["getKey"] },
      { id: "b4", acceptedAnswers: ["getValue"] },
    ],
    explanation:
      "Mapのエントリを反復処理するには `entrySet()` メソッドで `Set<Map.Entry<K,V>>` を取得します。各エントリから `getKey()` でキー、`getValue()` で値を取得できます。他の反復方法として `keySet()` でキーのみ、`values()` で値のみを取得する方法もあります。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-2",
    description:
      "ComparableインターフェースをPersonクラスに実装して、年齢順にソートできるようにするコードを完成させてください。",
    code: `public class Person implements ____<Person> {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public int ____(Person other) {
        return Integer.____(this.age, other.age);
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Comparable"] },
      { id: "b2", acceptedAnswers: ["compareTo"] },
      { id: "b3", acceptedAnswers: ["compare"] },
    ],
    explanation:
      "Comparableインターフェースを実装するには `compareTo()` メソッドをオーバーライドします。`Integer.compare()` は2つのint値を安全に比較するstaticメソッドで、引き算による比較よりオーバーフローの心配がありません。戻り値は負の値（小さい）、0（等しい）、正の値（大きい）です。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-3",
    description:
      "イテレータを使ってリストから特定の要素を安全に削除するコードを完成させてください。",
    code: `List<String> list = new ArrayList<>(List.of("A", "B", "C", "B", "D"));
Iterator<String> it = list.____();
while (it.____()) {
    if (it.____().equals("B")) {
        it.____();
    }
}
System.out.println(list); // [A, C, D]`,
    blanks: [
      { id: "b1", acceptedAnswers: ["iterator"] },
      { id: "b2", acceptedAnswers: ["hasNext"] },
      { id: "b3", acceptedAnswers: ["next"] },
      { id: "b4", acceptedAnswers: ["remove"] },
    ],
    explanation:
      "拡張for文の中でリストの要素を削除すると `ConcurrentModificationException` が発生します。安全に要素を削除するにはIteratorの `remove()` メソッドを使います。`iterator()` でイテレータを取得し、`hasNext()` で次の要素の有無を確認し、`next()` で要素を取得し、`remove()` で直前に取得した要素を削除します。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-4",
    description:
      "List.of()で作成した不変リストを変更可能なリストにコピーし、要素の削除条件を指定するコードを完成させてください。",
    code: `// 不変リストを変更可能なリストにコピー
List<Integer> nums = new ____(List.of(1, 2, 3, 4, 5, 6));

// 条件に一致する要素を一括削除（偶数を削除）
nums.____(n -> n % 2 == 0);

// リストを逆順にする
Collections.____(nums);
System.out.println(nums); // [5, 3, 1]`,
    blanks: [
      { id: "b1", acceptedAnswers: ["ArrayList<>", "ArrayList<Integer>"] },
      { id: "b2", acceptedAnswers: ["removeIf"] },
      { id: "b3", acceptedAnswers: ["reverse"] },
    ],
    explanation:
      "`new ArrayList<>(List.of(...))` で不変リストの要素を持つ変更可能なリストを作成できます。`removeIf()` はPredicate条件に一致する要素を一括削除するJava 8以降のメソッドで、Iteratorを使った手動削除より簡潔です。`Collections.reverse()` はリストの要素順序を逆転させるstaticメソッドです。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-5",
    description:
      "TreeMapを使ってソートされたMapを作成し、範囲検索を行うコードを完成させてください。",
    code: `TreeMap<Integer, String> map = new TreeMap<>();
map.put(1, "One");
map.put(3, "Three");
map.put(5, "Five");
map.put(7, "Seven");
map.put(9, "Nine");

// キー3以上7以下のエントリを取得
SortedMap<Integer, String> sub = map.____(3, 8);

// 最小のキーを取得
Integer first = map.____();

// 最大のキーを取得
Integer last = map.____();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["subMap"] },
      { id: "b2", acceptedAnswers: ["firstKey"] },
      { id: "b3", acceptedAnswers: ["lastKey"] },
    ],
    explanation:
      "TreeMapはSortedMapインターフェースを実装しており、キーが自然順序でソートされます。`subMap(fromKey, toKey)` はfromKey（含む）からtoKey（含まない）までの範囲のビューを返します。`firstKey()` は最小のキー、`lastKey()` は最大のキーを返します。TreeMapはNavigableMapも実装しており、`floorKey()`, `ceilingKey()` などのナビゲーション操作も提供します。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-6",
    description:
      "MapのcomputeIfAbsentメソッドとmergeメソッドを使ったコードを完成させてください。",
    code: `Map<String, List<String>> groups = new HashMap<>();

// キーが存在しない場合のみ新しいリストを作成して追加
groups.____(\"fruits\", k -> new ArrayList<>()).add(\"Apple\");
groups.computeIfAbsent(\"fruits\", k -> new ArrayList<>()).add(\"Banana\");

// mergeで既存値と新しい値を結合
Map<String, Integer> scores = new HashMap<>();
scores.put(\"Alice\", 80);
scores.____(\"Alice\", 20, Integer::sum);
System.out.println(scores.get(\"Alice\")); // 100`,
    blanks: [
      { id: "b1", acceptedAnswers: ["computeIfAbsent"] },
      { id: "b2", acceptedAnswers: ["merge"] },
    ],
    explanation:
      "`computeIfAbsent()` はキーが存在しない場合にのみFunctionを実行して値を計算・格納し、そのキーの値を返します。マルチマップのパターンで非常に便利です。`merge()` は既存の値がある場合にBiFunctionで既存値と新しい値をマージします。`Integer::sum` は2つの整数を加算するメソッド参照で、ここでは80+20=100になります。",
  },
  {
    type: "fill_in_blank",
    id: "15-fb-7",
    description:
      "Collectionsクラスのユーティリティメソッドを使ったコードを完成させてください。",
    code: `List<Integer> list = new ArrayList<>(List.of(5, 2, 8, 1, 9));

// 最大値を取得
int max = Collections.____(list);

// 出現回数をカウント
int count = Collections.____(list, 5);

// 変更不可のリストでラップ
List<Integer> readOnly = Collections.____(list);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["max"] },
      { id: "b2", acceptedAnswers: ["frequency"] },
      { id: "b3", acceptedAnswers: ["unmodifiableList"] },
    ],
    explanation:
      "`Collections.max()` は自然順序付けに基づく最大値を返します。`Collections.frequency()` は指定した要素の出現回数をカウントします。`Collections.unmodifiableList()` は元のリストの変更不可ビューを返し、このビューに対する変更操作はUnsupportedOperationExceptionをスローします。ただし元のリストの変更はビューに反映されます。",
  },
  {
    type: "code_writing",
    id: "15-cw-1",
    description:
      "文字列のリストを受け取り、各文字列の出現回数をMapで集計して出力するプログラムを書いてください。Map.getOrDefault() または Map.merge() を使用すること。入力: {\"apple\", \"banana\", \"apple\", \"cherry\", \"banana\", \"apple\"}",
    starterCode: `import java.util.*;

public class WordCount {
    public static void main(String[] args) {
        String[] words = {"apple", "banana", "apple", "cherry", "banana", "apple"};
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "apple: 3\nbanana: 2\ncherry: 1",
    keywords: ["HashMap", "getOrDefault", "put"],
    sampleAnswer: `import java.util.*;

public class WordCount {
    public static void main(String[] args) {
        String[] words = {"apple", "banana", "apple", "cherry", "banana", "apple"};
        Map<String, Integer> countMap = new HashMap<>();
        for (String word : words) {
            countMap.put(word, countMap.getOrDefault(word, 0) + 1);
        }
        for (Map.Entry<String, Integer> entry : countMap.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}`,
    explanation:
      "`Map.getOrDefault(key, defaultValue)` はキーが存在しない場合にデフォルト値を返すメソッドです。これにより、初回アクセス時のnullチェックが不要になります。別解として `merge()` メソッドを使う方法もあります: `countMap.merge(word, 1, Integer::sum);`。これはJava 8以降の機能で、キーが存在しなければ第2引数の値を設定し、存在すれば第3引数のBiFunctionで既存値と新しい値をマージします。",
  },
  {
    type: "code_writing",
    id: "15-cw-2",
    description:
      "Comparatorを使って、Studentオブジェクトのリストを成績の降順でソートし、成績が同じ場合は名前のアルファベット順でソートするプログラムを書いてください。Comparator.comparing() と thenComparing() を使用すること。",
    starterCode: `import java.util.*;

public class StudentSort {
    static class Student {
        String name;
        int score;
        Student(String name, int score) {
            this.name = name;
            this.score = score;
        }
        public String toString() {
            return name + "(" + score + ")";
        }
    }

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(List.of(
            new Student("Tanaka", 85),
            new Student("Suzuki", 92),
            new Student("Sato", 85),
            new Student("Yamada", 92)
        ));
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Suzuki(92), Yamada(92), Sato(85), Tanaka(85)",
    keywords: ["Comparator", "comparing", "thenComparing", "sort"],
    sampleAnswer: `import java.util.*;

public class StudentSort {
    static class Student {
        String name;
        int score;
        Student(String name, int score) {
            this.name = name;
            this.score = score;
        }
        public String toString() {
            return name + "(" + score + ")";
        }
    }

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(List.of(
            new Student("Tanaka", 85),
            new Student("Suzuki", 92),
            new Student("Sato", 85),
            new Student("Yamada", 92)
        ));
        students.sort(
            Comparator.comparingInt((Student s) -> s.score).reversed()
                .thenComparing(s -> s.name)
        );
        System.out.println(students);
    }
}`,
    explanation:
      "`Comparator.comparingInt()` は整数値で比較するComparatorを生成します。`reversed()` で降順に変更し、`thenComparing()` で第2ソートキーを追加できます。このメソッドチェーンによるComparatorの構築はJava 8以降の強力な機能で、複雑なソート条件を宣言的に記述できます。Oracle Gold試験ではこのパターンの理解が求められます。",
  },
  {
    type: "code_writing",
    id: "15-cw-3",
    description:
      "HashSetが重複判定に使用するequals()とhashCode()の実装を含むBookクラスを作成してください。以下の条件を満たすこと：\n1. Bookクラスはtitle(String)とisbn(String)フィールドを持つ\n2. isbnが同じならば同一の本とみなす\n3. HashSetに追加して重複が除去されることを確認する\n4. TreeSetにも追加してタイトル順にソートされることを確認する（Comparable実装）",
    starterCode: `import java.util.*;

public class BookCollection {
    // ここにBookクラスとメインメソッドを書いてください

}`,
    expectedOutput: "HashSet size: 2\nTreeSet: [Book{title='Java入門', isbn='111'}, Book{title='Python入門', isbn='222'}]",
    keywords: ["equals", "hashCode", "Comparable", "compareTo", "HashSet", "TreeSet"],
    sampleAnswer: `import java.util.*;

public class BookCollection {
    static class Book implements Comparable<Book> {
        String title;
        String isbn;

        Book(String title, String isbn) {
            this.title = title;
            this.isbn = isbn;
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof Book)) return false;
            Book book = (Book) o;
            return isbn.equals(book.isbn);
        }

        @Override
        public int hashCode() {
            return isbn.hashCode();
        }

        @Override
        public int compareTo(Book other) {
            return this.title.compareTo(other.title);
        }

        @Override
        public String toString() {
            return "Book{title='" + title + "', isbn='" + isbn + "'}";
        }
    }

    public static void main(String[] args) {
        Set<Book> hashSet = new HashSet<>();
        hashSet.add(new Book("Java入門", "111"));
        hashSet.add(new Book("Java入門 改訂版", "111"));
        hashSet.add(new Book("Python入門", "222"));
        System.out.println("HashSet size: " + hashSet.size());

        Set<Book> treeSet = new TreeSet<>(hashSet);
        System.out.println("TreeSet: " + treeSet);
    }
}`,
    explanation:
      "HashSetの重複判定はhashCode()とequals()に依存します。同じisbnを持つBookは同じhashCode()を返し、equals()もtrueを返すため、HashSetに追加しても1つだけ格納されます。TreeSetはComparableまたはComparatorによるソート順で要素を管理します。equals()とhashCode()の契約（equals()がtrueならhashCode()も同じ）を正しく実装することが、コレクションの正常な動作に不可欠です。",
  },
  {
    type: "code_writing",
    id: "15-cw-4",
    description:
      "LinkedHashMapを使ってLRU（Least Recently Used）キャッシュを実装してください。以下の条件を満たすこと：\n1. 最大容量を指定できるコンストラクタを持つ\n2. 容量を超えた場合、最も古くアクセスされたエントリが自動削除される\n3. get()でアクセスした場合もアクセス順が更新される",
    starterCode: `import java.util.*;

public class LRUCache<K, V> {
    // ここにコードを書いてください

    public static void main(String[] args) {
        LRUCache<String, Integer> cache = new LRUCache<>(3);
        cache.put("a", 1);
        cache.put("b", 2);
        cache.put("c", 3);
        cache.get("a");       // "a" が最近使用された
        cache.put("d", 4);    // 最も古い "b" が削除される
        System.out.println(cache);
    }
}`,
    expectedOutput: "{c=3, a=1, d=4}",
    keywords: ["LinkedHashMap", "removeEldestEntry", "accessOrder"],
    sampleAnswer: `import java.util.*;

public class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int maxSize;

    public LRUCache(int maxSize) {
        super(maxSize, 0.75f, true); // accessOrder=true
        this.maxSize = maxSize;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > maxSize;
    }

    public static void main(String[] args) {
        LRUCache<String, Integer> cache = new LRUCache<>(3);
        cache.put("a", 1);
        cache.put("b", 2);
        cache.put("c", 3);
        cache.get("a");
        cache.put("d", 4);
        System.out.println(cache);
    }
}`,
    explanation:
      "LinkedHashMapのコンストラクタの第3引数 `accessOrder=true` を指定すると、挿入順ではなくアクセス順でエントリが管理されます。`removeEldestEntry()` をオーバーライドして `size() > maxSize` を返すと、容量を超えた時点で最も古い（最も長くアクセスされていない）エントリが自動削除されます。これはキャッシュの実装パターンとしてJavaの面接でもよく出題されるテーマです。",
  },
  {
    type: "code_writing",
    id: "15-cw-5",
    description:
      "NavigableSetの機能を使って、整数のセットに対する範囲検索と近傍検索を行うプログラムを書いてください。以下を実装すること：\n1. floor()/ceiling() - 指定値以下/以上の最も近い要素を取得\n2. headSet()/tailSet() - 指定値より小さい/大きい要素のサブセットを取得\n3. descendingSet() - 逆順のセットを取得\n入力: {10, 20, 30, 40, 50}",
    starterCode: `import java.util.*;

public class NavigableSetDemo {
    public static void main(String[] args) {
        TreeSet<Integer> set = new TreeSet<>(List.of(10, 20, 30, 40, 50));
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "floor(25): 20\nceiling(25): 30\nheadSet(30): [10, 20]\ntailSet(30): [30, 40, 50]\ndescending: [50, 40, 30, 20, 10]",
    keywords: ["TreeSet", "floor", "ceiling", "headSet", "tailSet", "descendingSet"],
    sampleAnswer: `import java.util.*;

public class NavigableSetDemo {
    public static void main(String[] args) {
        TreeSet<Integer> set = new TreeSet<>(List.of(10, 20, 30, 40, 50));

        System.out.println("floor(25): " + set.floor(25));
        System.out.println("ceiling(25): " + set.ceiling(25));
        System.out.println("headSet(30): " + set.headSet(30));
        System.out.println("tailSet(30): " + set.tailSet(30));
        System.out.println("descending: " + set.descendingSet());
    }
}`,
    explanation:
      "TreeSetはNavigableSetインターフェースを実装しており、豊富なナビゲーション操作を提供します。`floor(e)` はe以下の最大要素、`ceiling(e)` はe以上の最小要素を返します。`lower(e)` はe未満の最大、`higher(e)` はe超過の最小です。`headSet(e)` はe未満の要素のビュー、`tailSet(e)` はe以上の要素のビューを返します。`descendingSet()` は逆順のビューを返します。これらはJava認定試験Gold level向けの重要トピックです。",
  },
];
