import { Chapter } from "@/types/lesson";

export const chapter18: Chapter = {
  id: 18,
  title: "Enum と レコード",
  phase: 2,
  description: "特殊なクラス定義",
  sections: [
    {
      id: "18-1",
      title: "enum型の基本",
      content: `## enum型の基本

enumは定数の集合を型安全に定義します。

\`\`\`java
public enum Season {
    SPRING, SUMMER, AUTUMN, WINTER
}

Season s = Season.SPRING;
System.out.println(s);         // SPRING
System.out.println(s.name());  // "SPRING"
System.out.println(s.ordinal()); // 0

// 全値の取得
for (Season season : Season.values()) {
    System.out.println(season);
}

// 文字列から変換
Season winter = Season.valueOf("WINTER");
\`\`\`

### switch文での使用

\`\`\`java
Season season = Season.SUMMER;
switch (season) {
    case SPRING -> System.out.println("春");
    case SUMMER -> System.out.println("夏");
    case AUTUMN -> System.out.println("秋");
    case WINTER -> System.out.println("冬");
}
\`\`\``
    },
    {
      id: "18-2",
      title: "メソッド付きenum",
      content: `## メソッド付きenum

enumにはフィールド、コンストラクタ、メソッドを持たせることができます。

\`\`\`java
public enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    VENUS(4.869e+24, 6.0518e6),
    EARTH(5.976e+24, 6.37814e6),
    MARS(6.421e+23, 3.3972e6);

    private final double mass;
    private final double radius;

    // コンストラクタ（暗黙的にprivate）
    Planet(double mass, double radius) {
        this.mass = mass;
        this.radius = radius;
    }

    double surfaceGravity() {
        final double G = 6.67300E-11;
        return G * mass / (radius * radius);
    }

    double surfaceWeight(double otherMass) {
        return otherMass * surfaceGravity();
    }
}
\`\`\`

### 抽象メソッド付きenum

\`\`\`java
public enum Operation {
    PLUS {
        @Override
        public double apply(double x, double y) { return x + y; }
    },
    MINUS {
        @Override
        public double apply(double x, double y) { return x - y; }
    },
    TIMES {
        @Override
        public double apply(double x, double y) { return x * y; }
    },
    DIVIDE {
        @Override
        public double apply(double x, double y) { return x / y; }
    };

    public abstract double apply(double x, double y);
}

double result = Operation.PLUS.apply(3, 4);  // 7.0
\`\`\``
    },
    {
      id: "18-3",
      title: "enumの応用",
      content: `## enumの応用

### インターフェースの実装

\`\`\`java
interface Describable {
    String getDescription();
}

enum Color implements Describable {
    RED("赤色"),
    GREEN("緑色"),
    BLUE("青色");

    private final String description;

    Color(String description) {
        this.description = description;
    }

    @Override
    public String getDescription() {
        return description;
    }
}
\`\`\`

### EnumSet と EnumMap

\`\`\`java
import java.util.EnumSet;
import java.util.EnumMap;

// EnumSet: enum専用の高効率Set
EnumSet<Season> warm = EnumSet.of(Season.SPRING, Season.SUMMER);
EnumSet<Season> all = EnumSet.allOf(Season.class);

// EnumMap: enum をキーとする高効率Map
EnumMap<Season, String> descriptions = new EnumMap<>(Season.class);
descriptions.put(Season.SPRING, "桜の季節");
descriptions.put(Season.SUMMER, "暑い季節");
\`\`\``
    },
    {
      id: "18-4",
      title: "record（レコード）",
      content: `## record（Java 16+）

データの保持を目的とした簡潔なクラス定義です。

\`\`\`java
// 従来のクラス（ボイラープレートが多い）
public class PointClass {
    private final int x;
    private final int y;
    public PointClass(int x, int y) { this.x = x; this.y = y; }
    public int x() { return x; }
    public int y() { return y; }
    // equals, hashCode, toString も必要...
}

// record なら1行
public record Point(int x, int y) {}
\`\`\`

recordが自動生成するもの:
- コンストラクタ（全フィールド）
- アクセサメソッド（x(), y()）
- equals(), hashCode(), toString()

\`\`\`java
Point p = new Point(3, 4);
System.out.println(p.x());      // 3
System.out.println(p.y());      // 4
System.out.println(p);          // Point[x=3, y=4]

Point p2 = new Point(3, 4);
System.out.println(p.equals(p2)); // true
\`\`\`

### カスタムコンストラクタ

\`\`\`java
public record Range(int min, int max) {
    // コンパクトコンストラクタ
    Range {
        if (min > max) {
            throw new IllegalArgumentException("min > max");
        }
    }
}
\`\`\`

> **制約**: recordは暗黙的にfinal。継承不可。フィールドは暗黙的にfinal。`
    },
    {
      id: "18-5",
      title: "sealed classesとの組み合わせ",
      content: `## sealed classes（Java 17+）

継承できるクラスを明示的に制限します。

\`\`\`java
public sealed class Shape permits Circle, Rectangle, Triangle {
    // 共通のメソッド
}

public final class Circle extends Shape {
    double radius;
}

public final class Rectangle extends Shape {
    double width, height;
}

public non-sealed class Triangle extends Shape {
    // non-sealed: さらなるサブクラスを許可
}
\`\`\`

### sealed interface

\`\`\`java
public sealed interface Result<T> permits Success, Failure {
}

public record Success<T>(T value) implements Result<T> {}
public record Failure<T>(String error) implements Result<T> {}
\`\`\`

### パターンマッチングとの組み合わせ

\`\`\`java
static String describe(Shape shape) {
    return switch (shape) {
        case Circle c -> "円（半径: " + c.radius + "）";
        case Rectangle r -> "長方形（" + r.width + "x" + r.height + "）";
        case Triangle t -> "三角形";
    };
    // sealed なので全パターンを網羅 → default 不要
}
\`\`\`

sealed classesにより、コンパイラがswitch式の網羅性を検証できます。`
    }
  ]
};
