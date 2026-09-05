# 参数与返回

## 声明对象时的参数类型

```ts
  constructor({
    allow_backslash = true,
    allow_slash = true,
    output_without_dot = false
  }: {
    allow_backslash?: boolean,
    allow_slash?: boolean,
    output_without_dot?: boolean
  } = {})
```

其中, `allow_backslash` 或 `allow_slash` 若设置为`false`, 则
反斜杠 或 斜杠 会失去他们原有的特殊功能, 成为普通字符

`output_without_dot`舍去`.`的特殊功能, 但是输出会直奔`result`而非`residue`

### 读取属性和调用方法

声明对象后, 你可以随时读取`residue`和`status`属性或调用`run()`方法

```ts
residue: string,
status: 0 | 1 | 2
```

## 运行代码 (调用run方法时) 的参数与返回类型

```ts
  run(code: string): string
```

传入 `code` ssdot代码

返回结果为运行代码后的结果

