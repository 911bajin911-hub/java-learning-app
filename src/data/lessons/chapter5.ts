import { Chapter } from "@/types/lesson";

export const chapter5: Chapter = {
  id: 5,
  title: "ループ",
  phase: 1,
  description: "繰り返し処理の基本と応用テクニック",
  sections: [
    {
      id: "5-1",
      title: "for文",
      content: `## for文

\`for\` 文は、繰り返し回数が事前にわかっている場合に最もよく使われるループ構文です。
初期化、条件判定、更新の3つの部分で構成されます。

### 基本構文

\`\`\`java
for (初期化式; 条件式; 更新式) {
    // 繰り返し実行される処理
}
\`\`\`

### 実行の流れ

1. **初期化式**が1回だけ実行される
2. **条件式**が評価され、\`true\` ならループ本体を実行
3. ループ本体の実行後に**更新式**が実行される
4. 手順2に戻る（条件式が \`false\` になるまで繰り返し）

### 基本的な使い方

\`\`\`java
// 0から4まで出力
for (int i = 0; i < 5; i++) {
    System.out.println("i = " + i);
}
// 出力: i = 0, i = 1, i = 2, i = 3, i = 4

// 10から1までカウントダウン
for (int i = 10; i >= 1; i--) {
    System.out.print(i + " ");
}
// 出力: 10 9 8 7 6 5 4 3 2 1

// 2ずつ増加
for (int i = 0; i <= 10; i += 2) {
    System.out.print(i + " ");
}
// 出力: 0 2 4 6 8 10
\`\`\`

### for文の各部分の省略

\`for\` 文の3つの部分はすべて省略可能です。

\`\`\`java
// 初期化式の省略
int i = 0;
for (; i < 5; i++) {
    System.out.print(i + " ");
}

// 更新式の省略
for (int j = 0; j < 5; ) {
    System.out.print(j + " ");
    j++;
}

// すべて省略（無限ループ）
// for (;;) {
//     // 無限に繰り返される
//     // break で脱出しなければ永遠に続く
// }
\`\`\`

### 複数の変数を使うfor文

\`\`\`java
// 初期化式と更新式に複数の変数を使用（カンマで区切る）
for (int i = 0, j = 10; i < j; i++, j--) {
    System.out.println("i=" + i + ", j=" + j);
}
// 出力:
// i=0, j=10
// i=1, j=9
// i=2, j=8
// i=3, j=7
// i=4, j=6

// 注意: 異なる型の変数は宣言できない
// for (int i = 0, long j = 10; ...) { }  // コンパイルエラー！
\`\`\`

### ループ変数のスコープ

\`\`\`java
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
// System.out.println(i);  // コンパイルエラー！i はfor文のスコープ内のみ

// ループの外で変数を使いたい場合は外で宣言する
int count;
for (count = 0; count < 10; count++) {
    // 処理
}
System.out.println("ループ後: " + count);  // 10
\`\`\`

### ネストしたfor文（多重ループ）

\`\`\`java
// 九九の表
for (int i = 1; i <= 9; i++) {
    for (int j = 1; j <= 9; j++) {
        System.out.printf("%3d", i * j);
    }
    System.out.println();
}
\`\`\`

### 試験のポイント

- 初期化式は最初に1回だけ実行される
- 条件式は毎回ループ本体の前に評価される
- 更新式はループ本体の後に実行される
- ループ変数のスコープは \`for\` 文の内側に限定される
- 初期化式で宣言する複数の変数は同じ型でなければならない
- \`for (;;)\` は合法な無限ループ`,
    },
    {
      id: "5-2",
      title: "while文とdo-while文",
      content: `## while文とdo-while文

\`while\` 文と \`do-while\` 文は、条件に基づいてループを制御する構文です。
繰り返し回数が事前に定まらない場合に特に有用です。

### while文の基本構文

\`\`\`java
while (条件式) {
    // 条件式が true の間、繰り返し実行される
}
\`\`\`

### while文の使い方

\`\`\`java
// 基本的な while ループ
int count = 0;
while (count < 5) {
    System.out.println("count = " + count);
    count++;
}
// 出力: count = 0, 1, 2, 3, 4

// 条件式が最初から false の場合、ループ本体は一度も実行されない
int x = 10;
while (x < 5) {
    System.out.println("実行されない");
}
\`\`\`

### 実用的なwhile文の例

\`\`\`java
// 数値の桁数を求める
int number = 12345;
int digits = 0;
int temp = number;
while (temp > 0) {
    digits++;
    temp /= 10;
}
System.out.println(number + " は " + digits + " 桁");
// 出力: 12345 は 5 桁

// ユークリッドの互除法（最大公約数）
int a = 48, b = 18;
while (b != 0) {
    int r = a % b;
    a = b;
    b = r;
}
System.out.println("最大公約数: " + a);  // 6
\`\`\`

### do-while文の基本構文

\`do-while\` 文は、ループ本体を**最低1回は実行**してから条件を判定します。

\`\`\`java
do {
    // 最低1回は実行され、その後条件式が true の間繰り返す
} while (条件式);  // セミコロンが必要
\`\`\`

### do-while文の使い方

\`\`\`java
// 基本的な do-while ループ
int count = 0;
do {
    System.out.println("count = " + count);
    count++;
} while (count < 5);
// 出力: count = 0, 1, 2, 3, 4

// while文との違い: 条件が最初から false でも1回は実行される
int x = 10;
do {
    System.out.println("1回は実行される: x = " + x);
} while (x < 5);
// 出力: 1回は実行される: x = 10
\`\`\`

### while と do-while の比較

\`\`\`java
// while: 前判定ループ（条件を先にチェック）
int a = 10;
while (a < 5) {
    System.out.println("while: " + a);  // 実行されない
    a++;
}

// do-while: 後判定ループ（処理を先に実行）
int b = 10;
do {
    System.out.println("do-while: " + b);  // 1回実行される
    b++;
} while (b < 5);
\`\`\`

### 無限ループ

\`\`\`java
// while での無限ループ
// while (true) {
//     // break で脱出しない限り永遠に続く
// }

// 入力値の検証ループ（do-while が適する典型例）
java.util.Scanner scanner = new java.util.Scanner(System.in);
int input;
do {
    System.out.print("1〜10の数字を入力: ");
    input = scanner.nextInt();
} while (input < 1 || input > 10);
System.out.println("入力値: " + input);
\`\`\`

### 試験のポイント

- \`while\` は前判定（0回以上の実行）、\`do-while\` は後判定（1回以上の実行）
- \`do-while\` の末尾にはセミコロン \`;\` が必要
- 条件が最初から \`false\` の場合: \`while\` は0回実行、\`do-while\` は1回実行
- \`while (true)\` は合法な無限ループ
- ループ内で条件を変化させないと無限ループになるので注意`,
    },
    {
      id: "5-3",
      title: "拡張for文",
      content: `## 拡張for文

拡張 \`for\` 文（for-each文）は、配列やコレクションのすべての要素を順に処理するための簡潔な構文です。
Java 5で導入され、要素を1つずつ取り出して処理する際に、インデックスの管理が不要になります。

### 基本構文

\`\`\`java
for (要素の型 変数名 : 配列またはIterable) {
    // 各要素に対する処理
}
\`\`\`

### 配列での使用

\`\`\`java
int[] numbers = {10, 20, 30, 40, 50};

// 通常の for 文
for (int i = 0; i < numbers.length; i++) {
    System.out.print(numbers[i] + " ");
}
// 出力: 10 20 30 40 50

// 拡張 for 文（同じ結果をより簡潔に）
for (int num : numbers) {
    System.out.print(num + " ");
}
// 出力: 10 20 30 40 50
\`\`\`

### 文字列配列での使用

\`\`\`java
String[] fruits = {"りんご", "みかん", "バナナ"};

for (String fruit : fruits) {
    System.out.println("果物: " + fruit);
}
// 出力:
// 果物: りんご
// 果物: みかん
// 果物: バナナ
\`\`\`

### コレクションでの使用

\`\`\`java
import java.util.List;
import java.util.ArrayList;

List<String> names = new ArrayList<>();
names.add("田中");
names.add("鈴木");
names.add("佐藤");

for (String name : names) {
    System.out.println("名前: " + name);
}

// Map の場合は entrySet() を使う
import java.util.Map;
import java.util.HashMap;

Map<String, Integer> scores = new HashMap<>();
scores.put("国語", 85);
scores.put("数学", 92);
scores.put("英語", 78);

for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}
\`\`\`

### 拡張for文の制限

\`\`\`java
int[] numbers = {10, 20, 30, 40, 50};

// 制限1: インデックスにアクセスできない
for (int num : numbers) {
    // 何番目の要素かを知る手段がない
    System.out.println(num);
}

// 制限2: 要素の変更が元の配列に反映されない（プリミティブ型の場合）
for (int num : numbers) {
    num = num * 2;  // ローカル変数 num が変更されるだけ
}
System.out.println(numbers[0]);  // 10（変更されていない）

// 制限3: ループ中に要素の追加・削除ができない（コレクション）
// List<String> list = new ArrayList<>(List.of("a", "b", "c"));
// for (String s : list) {
//     list.remove(s);  // ConcurrentModificationException！
// }

// 制限4: 逆順での走査ができない
// 逆順が必要な場合は通常の for 文を使う
for (int i = numbers.length - 1; i >= 0; i--) {
    System.out.print(numbers[i] + " ");
}
\`\`\`

### 多次元配列での使用

\`\`\`java
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

for (int[] row : matrix) {
    for (int value : row) {
        System.out.printf("%3d", value);
    }
    System.out.println();
}
\`\`\`

### 拡張for文が使える条件

\`\`\`java
// 拡張 for 文は以下に対して使用可能:
// 1. 配列
// 2. java.lang.Iterable を実装したクラス（List, Set, Queue 等）

// 以下は使用不可:
// - Map（ただし keySet(), values(), entrySet() は使用可能）
// - 配列でもIterableでもないオブジェクト
\`\`\`

### 試験のポイント

- 拡張 \`for\` 文は配列と \`Iterable\` 実装クラスに使用可能
- インデックスへのアクセスが必要な場合は通常の \`for\` 文を使う
- プリミティブ型の要素を変更しても元の配列には影響しない
- ループ中のコレクション変更は \`ConcurrentModificationException\` の原因になる
- \`null\` の配列やコレクションに対して拡張 \`for\` 文を使うと \`NullPointerException\` が発生する`,
    },
    {
      id: "5-4",
      title: "break文とcontinue文",
      content: `## break文とcontinue文

\`break\` と \`continue\` は、ループの流れを制御するための文です。
\`break\` はループを中断し、\`continue\` は現在の反復をスキップして次の反復に進みます。

### break文

\`break\` 文は、最も内側のループまたは \`switch\` 文から抜け出します。

\`\`\`java
// ループの途中で脱出
for (int i = 0; i < 10; i++) {
    if (i == 5) {
        break;  // i が 5 になったらループを抜ける
    }
    System.out.print(i + " ");
}
// 出力: 0 1 2 3 4
System.out.println(); // 改行
\`\`\`

### break文の実用例

\`\`\`java
// 配列から特定の値を検索
int[] numbers = {3, 7, 2, 9, 4, 1, 8};
int target = 9;
int foundIndex = -1;

for (int i = 0; i < numbers.length; i++) {
    if (numbers[i] == target) {
        foundIndex = i;
        break;  // 見つかったらループを終了
    }
}

if (foundIndex >= 0) {
    System.out.println(target + " はインデックス " + foundIndex + " にあります");
}
// 出力: 9 はインデックス 3 にあります
\`\`\`

### continue文

\`continue\` 文は、現在の反復の残りの処理をスキップし、次の反復に進みます。

\`\`\`java
// 偶数だけをスキップして奇数のみ出力
for (int i = 0; i < 10; i++) {
    if (i % 2 == 0) {
        continue;  // 偶数ならスキップ
    }
    System.out.print(i + " ");
}
// 出力: 1 3 5 7 9
\`\`\`

### continue文の実用例

\`\`\`java
// 負の数を除外して合計を計算
int[] values = {5, -3, 8, -1, 12, -7, 3};
int sum = 0;

for (int val : values) {
    if (val < 0) {
        continue;  // 負の数はスキップ
    }
    sum += val;
}
System.out.println("正の数の合計: " + sum);  // 28
\`\`\`

### while/do-while での break と continue

\`\`\`java
// while での break
int i = 0;
while (true) {
    if (i >= 5) {
        break;
    }
    System.out.print(i + " ");
    i++;
}
// 出力: 0 1 2 3 4

// while での continue
int j = 0;
while (j < 10) {
    j++;
    if (j % 3 == 0) {
        continue;  // 3の倍数をスキップ
    }
    System.out.print(j + " ");
}
// 出力: 1 2 4 5 7 8 10
\`\`\`

### for文でのcontinueの動作

\`\`\`java
// for 文では continue 後に更新式が実行される
for (int k = 0; k < 5; k++) {
    if (k == 2) {
        continue;  // k=2 をスキップするが、k++ は実行される
    }
    System.out.print(k + " ");
}
// 出力: 0 1 3 4

// while 文では continue の前に更新処理を入れないと無限ループの危険
// int m = 0;
// while (m < 5) {
//     if (m == 2) {
//         continue;  // m が更新されないため無限ループ！
//     }
//     System.out.print(m + " ");
//     m++;
// }
\`\`\`

### ネストしたループでの break と continue

\`\`\`java
// break は最も内側のループだけを抜ける
for (int x = 0; x < 3; x++) {
    for (int y = 0; y < 3; y++) {
        if (y == 1) {
            break;  // 内側のループだけを抜ける
        }
        System.out.println("x=" + x + ", y=" + y);
    }
}
// 出力:
// x=0, y=0
// x=1, y=0
// x=2, y=0
\`\`\`

### 試験のポイント

- \`break\` は最も内側のループまたは \`switch\` から脱出する
- \`continue\` は現在の反復をスキップして次の反復に進む
- \`for\` 文では \`continue\` の後に更新式が実行される
- \`while\` 文では \`continue\` の前に更新処理がないと無限ループになる危険がある
- ネストしたループでは、最も内側のループにのみ作用する`,
    },
    {
      id: "5-5",
      title: "ラベル付きbreak/continue",
      content: `## ラベル付きbreak/continue

通常の \`break\` や \`continue\` は最も内側のループにのみ作用しますが、
ラベルを付けることで、外側のループに対して \`break\` や \`continue\` を適用できます。

### ラベルの基本構文

\`\`\`java
ラベル名:
for (...) {
    for (...) {
        break ラベル名;     // ラベルが付いたループから脱出
        continue ラベル名;  // ラベルが付いたループの次の反復に進む
    }
}
\`\`\`

### ラベル付き break

\`\`\`java
// 外側のループを抜ける
outer:
for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
        if (i == 2 && j == 3) {
            break outer;  // 外側のループごと脱出
        }
        System.out.println("i=" + i + ", j=" + j);
    }
}
System.out.println("ループ終了");
// i=2, j=3 の時点で外側のループも含めて完全に脱出する
\`\`\`

### ラベル付き continue

\`\`\`java
// 外側のループの次の反復に進む
outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) {
            continue outer;  // 外側のループの次の反復に進む
        }
        System.out.println("i=" + i + ", j=" + j);
    }
}
// 出力:
// i=0, j=0
// i=1, j=0
// i=2, j=0
// j=1 の時点で内側のループの残りをスキップし、外側の次の反復(i++)に進む
\`\`\`

### 実用例: 2次元配列の検索

\`\`\`java
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
int target = 5;
boolean found = false;

search:
for (int i = 0; i < matrix.length; i++) {
    for (int j = 0; j < matrix[i].length; j++) {
        if (matrix[i][j] == target) {
            System.out.println(target + " は [" + i + "][" + j + "] にあります");
            found = true;
            break search;  // 見つかったら外側ループごと脱出
        }
    }
}

if (!found) {
    System.out.println(target + " は見つかりませんでした");
}
// 出力: 5 は [1][1] にあります
\`\`\`

### 実用例: 特定条件の行をスキップ

\`\`\`java
// 合計が10を超える行をスキップ
int[][] data = {
    {1, 2, 3},      // 合計 6 → 処理する
    {5, 5, 5},      // 合計 15 → スキップ
    {2, 3, 4},      // 合計 9 → 処理する
};

rowLoop:
for (int[] row : data) {
    int rowSum = 0;
    for (int val : row) {
        rowSum += val;
        if (rowSum > 10) {
            continue rowLoop;  // この行の処理を中断し次の行へ
        }
    }
    System.out.println("処理完了: 合計 = " + rowSum);
}
// 出力:
// 処理完了: 合計 = 6
// 処理完了: 合計 = 9
\`\`\`

### ラベルの命名規則と制約

\`\`\`java
// ラベル名は通常の識別子と同じ規則
// 慣例的に、大文字やキャメルケースを使うことが多い
OUTER:
for (int i = 0; i < 3; i++) {
    INNER:
    for (int j = 0; j < 3; j++) {
        if (j == 1) break OUTER;
    }
}

// ラベルはループ（for, while, do-while）やブロックに付けられる
// ただし break のラベルはループ以外のブロックにも使用可能
blockLabel: {
    if (true) {
        break blockLabel;  // ブロックから脱出
    }
    System.out.println("実行されない");
}
System.out.println("ブロックの外");

// continue はループにのみ使用可能（ブロックには使えない）
\`\`\`

### ラベルなしとの比較

\`\`\`java
// ラベルなし break: 最も内側のループだけ脱出
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) break;  // 内側のループだけ脱出
        System.out.print("[" + i + "," + j + "] ");
    }
}
// 出力: [0,0] [1,0] [2,0]

System.out.println();

// ラベル付き break: 指定したループから脱出
loop:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) break loop;  // 外側のループごと脱出
        System.out.print("[" + i + "," + j + "] ");
    }
}
// 出力: [0,0]
\`\`\`

### 試験のポイント

- ラベルはループや文の直前に \`ラベル名:\` の形式で記述する
- \`break ラベル名\` でラベルの付いたループから脱出できる
- \`continue ラベル名\` でラベルの付いたループの次の反復に進める
- \`break\` のラベルはブロック文にも使えるが、\`continue\` のラベルはループにのみ使用可能
- 多重ループを一度に抜ける唯一の方法（\`return\` 以外）
- ラベル名は識別子の命名規則に従う`,
    },
  ],
};
