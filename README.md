# Ssdot TS Impl'tion

移除了[java impl'tion](https://github.com/LiaoxyuCM/ssdotjava)里的所有参数, 现在
- `keepResidue`, `keepStatus`默认为`true`
- `trimEnd`默认为`false`

不再会有交互式环境, 编译出来的产物仅为其他JS代码提供\(浏览器, Node等\). 所以
- `verbose`为`undefined`

[ts impl'tion可以传的参数以及返回结果](./docs/arguments.md)

[ssdot语法](./docs/syntax.md)
