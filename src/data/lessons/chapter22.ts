import { Chapter } from "@/types/lesson";

export const chapter22: Chapter = {
  id: 22,
  title: "並行処理 基礎",
  phase: 3,
  description: "マルチスレッドの基本",
  sections: [
    {
      id: "22-1",
      title: "スレッドの基本",
      content: `## スレッドの基本

スレッドはプログラム内で並行に実行される処理の単位です。

\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("メインスレッド: " +
            Thread.currentThread().getName());
        // メインスレッド: main
    }
}
\`\`\`

### スレッドのライフサイクル

1. **NEW**: 生成直後
2. **RUNNABLE**: 実行可能（start()呼び出し後）
3. **BLOCKED**: ロック待ち
4. **WAITING**: 無期限待機
5. **TIMED_WAITING**: 時間制限付き待機
6. **TERMINATED**: 終了

\`\`\`java
Thread t = new Thread(() -> System.out.println("Hello"));
System.out.println(t.getState());  // NEW
t.start();
// RUNNABLE → TERMINATED
\`\`\``
    },
    {
      id: "22-2",
      title: "Threadクラスの拡張とRunnable",
      content: `## Thread クラスの拡張と Runnable

### 方法1: Thread クラスを継承

\`\`\`java
class MyThread extends Thread {
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            System.out.println(getName() + ": " + i);
        }
    }
}

MyThread t = new MyThread();
t.start();  // run() が別スレッドで実行される
// t.run()  // これは現在のスレッドで実行（間違い！）
\`\`\`

### 方法2: Runnable インターフェース（推奨）

\`\`\`java
class MyTask implements Runnable {
    @Override
    public void run() {
        System.out.println("タスク実行中");
    }
}

Thread t = new Thread(new MyTask());
t.start();

// ラムダ式で簡潔に
Thread t2 = new Thread(() -> {
    System.out.println("ラムダでスレッド");
});
t2.start();
\`\`\`

### スレッドの制御

\`\`\`java
Thread t = new Thread(() -> {
    for (int i = 0; i < 5; i++) {
        System.out.println(i);
        try {
            Thread.sleep(1000); // 1秒スリープ
        } catch (InterruptedException e) {
            break;
        }
    }
});
t.start();
t.join();  // t の終了を待つ
System.out.println("完了");
\`\`\``
    },
    {
      id: "22-3",
      title: "synchronized（同期処理）",
      content: `## synchronized（同期処理）

複数スレッドが共有リソースに同時アクセスする際のデータ競合を防ぎます。

### synchronized メソッド

\`\`\`java
class Counter {
    private int count = 0;

    // synchronized メソッド
    synchronized void increment() {
        count++;
    }

    synchronized int getCount() {
        return count;
    }
}
\`\`\`

### synchronized ブロック

\`\`\`java
class SafeList {
    private List<String> list = new ArrayList<>();
    private final Object lock = new Object();

    void add(String item) {
        synchronized (lock) {
            list.add(item);
        }
    }

    int size() {
        synchronized (lock) {
            return list.size();
        }
    }
}
\`\`\`

### 競合状態の例

\`\`\`java
// synchronized なしだと結果が不定
Counter counter = new Counter();
Thread t1 = new Thread(() -> {
    for (int i = 0; i < 10000; i++) counter.increment();
});
Thread t2 = new Thread(() -> {
    for (int i = 0; i < 10000; i++) counter.increment();
});
t1.start(); t2.start();
t1.join(); t2.join();
System.out.println(counter.getCount());
// synchronized あり: 20000
// synchronized なし: 20000未満になることがある
\`\`\``
    },
    {
      id: "22-4",
      title: "wait/notifyによるスレッド間通信",
      content: `## wait / notify によるスレッド間通信

\`\`\`java
class SharedQueue {
    private Queue<Integer> queue = new LinkedList<>();
    private int capacity;

    SharedQueue(int capacity) {
        this.capacity = capacity;
    }

    synchronized void produce(int item) throws InterruptedException {
        while (queue.size() == capacity) {
            wait();  // キューが満杯なら待機
        }
        queue.add(item);
        System.out.println("Produced: " + item);
        notifyAll();  // 待機中の消費者に通知
    }

    synchronized int consume() throws InterruptedException {
        while (queue.isEmpty()) {
            wait();  // キューが空なら待機
        }
        int item = queue.poll();
        System.out.println("Consumed: " + item);
        notifyAll();  // 待機中の生産者に通知
        return item;
    }
}
\`\`\`

### wait/notify の規則

- \`wait()\`, \`notify()\`, \`notifyAll()\` は synchronized ブロック内で呼ぶ
- \`wait()\` は常に while ループで条件チェック（spurious wakeup 対策）
- \`notify()\` は1つのスレッド、\`notifyAll()\` は全スレッドを起こす`
    },
    {
      id: "22-5",
      title: "デッドロックと回避策",
      content: `## デッドロックと回避策

2つ以上のスレッドが互いのロック解放を待ち合い、永久に進めなくなる状態です。

\`\`\`java
// デッドロックの例
Object lockA = new Object();
Object lockB = new Object();

Thread t1 = new Thread(() -> {
    synchronized (lockA) {
        System.out.println("T1: lockA取得");
        try { Thread.sleep(100); } catch (Exception e) {}
        synchronized (lockB) {  // lockB を待つ
            System.out.println("T1: lockB取得");
        }
    }
});

Thread t2 = new Thread(() -> {
    synchronized (lockB) {
        System.out.println("T2: lockB取得");
        try { Thread.sleep(100); } catch (Exception e) {}
        synchronized (lockA) {  // lockA を待つ
            System.out.println("T2: lockA取得");
        }
    }
});

t1.start(); t2.start();
// T1はlockBを、T2はlockAを待ち → デッドロック！
\`\`\`

### 回避策

1. **ロック順序の統一**: 全スレッドで同じ順序でロック取得
2. **タイムアウト**: \`tryLock()\` でタイムアウト付きロック取得
3. **ロック粒度の最小化**: synchronized の範囲を最小限に
4. **高レベルAPIの使用**: \`java.util.concurrent\` パッケージ

\`\`\`java
// 回避: ロック順序を統一
Thread t1Fixed = new Thread(() -> {
    synchronized (lockA) {
        synchronized (lockB) { /* 安全 */ }
    }
});
Thread t2Fixed = new Thread(() -> {
    synchronized (lockA) {  // 同じ順序
        synchronized (lockB) { /* 安全 */ }
    }
});
\`\`\``
    }
  ]
};
