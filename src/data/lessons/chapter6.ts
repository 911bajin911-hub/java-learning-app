import { Chapter } from "@/types/lesson";

export const chapter6: Chapter = {
  id: 6,
  title: "配列",
  phase: 1,
  description: "複数のデータをまとめて管理",
  sections: [
    {
      id: "6-1",
      title: "一次元配列",
      content: `## 一次元配列

配列は同じ型の複数のデータをまとめて格納するデータ構造です。

### 配列の宣言と初期化

\`\`\`java
// 宣言と生成を分ける
int[] numbers;
numbers = new int[5];  // 要素数5の配列を生成

// 宣言と生成を同時に
int[] scores = new int[3];

// 初期値を指定して生成
int[] values = {10, 20, 30, 40, 50};
int[] data = new int[]{1, 2, 3};
\`\`\`

### 配列の基本操作

\`\`\`java
int[] arr = new int[5];

// 要素への代入
arr[0] = 10;
arr[1] = 20;

// 要素の参照
System.out.println(arr[0]);  // 10

// 配列の長さ
System.out.println(arr.length);  // 5

// デフォルト値（int型は0）
System.out.println(arr[4]);  // 0
\`\`\`

各プリミティブ型のデフォルト値:
- **整数型** (byte, short, int, long): \`0\`
- **浮動小数点型** (float, double): \`0.0\`
- **boolean**: \`false\`
- **char**: \`'\\u0000'\`（null文字）
- **参照型**: \`null\`

### 配列の走査

\`\`\`java
int[] nums = {10, 20, 30, 40, 50};

// インデックスを使ったfor文
for (int i = 0; i < nums.length; i++) {
    System.out.println("nums[" + i + "] = " + nums[i]);
}

// 拡張for文（for-each）
for (int n : nums) {
    System.out.println(n);
}
\`\`\`

> **注意**: 配列の範囲外にアクセスすると \`ArrayIndexOutOfBoundsException\` が発生します。`
    },
    {
      id: "6-2",
      title: "多次元配列",
      content: `## 多次元配列

Javaでは配列の配列として多次元配列を作成できます。

### 二次元配列

\`\`\`java
// 3行4列の二次元配列
int[][] matrix = new int[3][4];

// 初期値指定
int[][] table = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// 要素のアクセス
System.out.println(table[1][2]);  // 6（2行目3列目）
\`\`\`

### ジャグ配列（不均一配列）

各行の列数が異なる配列を作成できます。

\`\`\`java
int[][] jagged = new int[3][];
jagged[0] = new int[2];  // 1行目: 2列
jagged[1] = new int[4];  // 2行目: 4列
jagged[2] = new int[1];  // 3行目: 1列

// 走査
for (int i = 0; i < jagged.length; i++) {
    for (int j = 0; j < jagged[i].length; j++) {
        System.out.print(jagged[i][j] + " ");
    }
    System.out.println();
}
\`\`\`

### 二次元配列の走査

\`\`\`java
int[][] matrix = {{1, 2}, {3, 4}, {5, 6}};

// 拡張for文でのネスト走査
for (int[] row : matrix) {
    for (int val : row) {
        System.out.print(val + " ");
    }
    System.out.println();
}
\`\`\``
    },
    {
      id: "6-3",
      title: "Arraysクラスの主要メソッド",
      content: `## Arraysクラスの主要メソッド

\`java.util.Arrays\` クラスは配列操作に便利な静的メソッドを提供します。

\`\`\`java
import java.util.Arrays;

int[] arr = {5, 2, 8, 1, 9, 3};

// toString: 配列の内容を文字列で表示
System.out.println(Arrays.toString(arr));
// [5, 2, 8, 1, 9, 3]

// sort: 配列をソート
Arrays.sort(arr);
System.out.println(Arrays.toString(arr));
// [1, 2, 3, 5, 8, 9]

// binarySearch: 二分探索（ソート済み配列のみ）
int index = Arrays.binarySearch(arr, 5);
System.out.println(index);  // 3

// fill: 全要素を指定値で埋める
int[] filled = new int[5];
Arrays.fill(filled, 7);
System.out.println(Arrays.toString(filled));
// [7, 7, 7, 7, 7]

// equals: 配列の内容比較
int[] a = {1, 2, 3};
int[] b = {1, 2, 3};
System.out.println(Arrays.equals(a, b));  // true
System.out.println(a == b);               // false（参照比較）
\`\`\`

### 二次元配列向けメソッド

\`\`\`java
int[][] matrix = {{1, 2}, {3, 4}};
System.out.println(Arrays.deepToString(matrix));
// [[1, 2], [3, 4]]

int[][] other = {{1, 2}, {3, 4}};
System.out.println(Arrays.deepEquals(matrix, other));
// true
\`\`\``
    },
    {
      id: "6-4",
      title: "配列のコピー",
      content: `## 配列のコピー

### 浅いコピーと参照の共有

\`\`\`java
int[] original = {1, 2, 3};
int[] ref = original;  // 参照のコピー（同じ配列を指す）

ref[0] = 99;
System.out.println(original[0]);  // 99（元も変わる！）
\`\`\`

### Arrays.copyOf

\`\`\`java
int[] original = {1, 2, 3, 4, 5};

// 同じ長さでコピー
int[] copy1 = Arrays.copyOf(original, original.length);

// 長さを変えてコピー（拡張：余りは0）
int[] copy2 = Arrays.copyOf(original, 8);
System.out.println(Arrays.toString(copy2));
// [1, 2, 3, 4, 5, 0, 0, 0]

// 範囲指定コピー
int[] copy3 = Arrays.copyOfRange(original, 1, 4);
System.out.println(Arrays.toString(copy3));
// [2, 3, 4]
\`\`\`

### System.arraycopy

より低レベルで高速なコピー方法です。

\`\`\`java
int[] src = {10, 20, 30, 40, 50};
int[] dest = new int[5];

// src の index 1 から 3要素を、dest の index 0 にコピー
System.arraycopy(src, 1, dest, 0, 3);
System.out.println(Arrays.toString(dest));
// [20, 30, 40, 0, 0]
\`\`\`

### clone メソッド

\`\`\`java
int[] original = {1, 2, 3};
int[] cloned = original.clone();

cloned[0] = 99;
System.out.println(original[0]);  // 1（元は変わらない）
\`\`\`

> **注意**: 参照型の配列をコピーした場合、要素のオブジェクト自体は共有されます（浅いコピー）。`
    },
    {
      id: "6-5",
      title: "配列のソートと検索",
      content: `## 配列のソートと検索

### 基本型のソート

\`\`\`java
int[] nums = {5, 2, 8, 1, 9};
Arrays.sort(nums);  // 昇順ソート
System.out.println(Arrays.toString(nums));
// [1, 2, 5, 8, 9]

// 部分ソート（index 1 から 4 の手前まで）
int[] partial = {5, 2, 8, 1, 9};
Arrays.sort(partial, 1, 4);
System.out.println(Arrays.toString(partial));
// [5, 1, 2, 8, 9]
\`\`\`

### 文字列配列のソート

\`\`\`java
String[] names = {"Charlie", "Alice", "Bob"};
Arrays.sort(names);
System.out.println(Arrays.toString(names));
// [Alice, Bob, Charlie]
\`\`\`

### 二分探索

\`Arrays.binarySearch\` はソート済み配列に対して使用します。

\`\`\`java
int[] sorted = {1, 3, 5, 7, 9};

int idx1 = Arrays.binarySearch(sorted, 5);
System.out.println(idx1);  // 2

// 存在しない値の場合: -(挿入ポイント) - 1
int idx2 = Arrays.binarySearch(sorted, 4);
System.out.println(idx2);  // -3（4は index 2 に入る → -(2)-1 = -3）
\`\`\`

### 配列をListに変換

\`\`\`java
String[] arr = {"A", "B", "C"};
java.util.List<String> list = Arrays.asList(arr);
System.out.println(list);  // [A, B, C]

// 注意: asList で作った List はサイズ変更不可
// list.add("D");  // UnsupportedOperationException
\`\`\`

> **試験ポイント**: \`Arrays.asList()\` で返されるリストは固定サイズです。要素の変更は可能ですが、追加・削除はできません。`
    }
  ]
};
