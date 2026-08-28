# Ssdot TS Impl'tion

移除了[java impl'tion](https://github.com/LiaoxyuCM/ssdotjava)里的所有参数, 现在
- `keepResidue`, `keepStatus`默认为`true`
- `trimEnd`默认为`false`

不再会有交互式环境, 编译出来的产物仅为其他JS代码提供\(浏览器, Node等\). 所以
- `verbose`为`undefined`

## 语法

### 注释

```txt
/comment_content/
```

两个`/`之间的内容会被当做注释忽略掉

### 输出字符

```txt
Hello, world!.
```

`.` 用于输出前面的所有字符并换行

### 转义

一共有三种特殊字符\(对于三个语法\)

- `.`
- `\`
- `/`

```txt
example\.com.
```

`\`用于转义下一个字符为普通字符\(包括转义它自己`\\`\)

> [!NOTE]
> 如果下一个字符不是特殊字符, 那转义了跟没转义一样, 浪费

> [!TIP]
> 若在注释内想表达一个`/`, 和注释外面的`/`转义方式不一样
> 使用`//` \(特性: 第一个`/`代表注释的结束, 第二个`/`代表另外一个注释的开始\)

### 示例

```txt
Slash (\/) is a special character, so we need/n't/ to escape it with a backslash (\\) to use it\..The/ first but not the/ second line!.
```

## 状态表

| 状态       | 意义     | 内部使用   |
| ---------- | -------- | ---------- |
| 0 \(默认\) | 程序部分 | NORMAL     |
| 1          | 转义     | BACKSLASH  |
| 2          | 注释     | COMMENT    |

