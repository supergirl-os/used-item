# 如何添加自己的二手商品

所有商品照片和资料都放在这个 `products` 文件夹中。

## 第一步：添加照片

把拍好的照片复制到 `products/images` 文件夹。推荐：

- 使用 `.jpg` 或 `.webp` 格式
- 每件商品使用一张主图
- 建议图片比例接近 4:5，最短边至少 1000 像素
- 文件名使用英文、小写字母和连字符，例如 `wooden-chair.jpg`

## 第二步：填写商品资料

打开 `catalog.js`，在 `window.PRODUCTS = [` 和最后的 `];` 之间添加商品：

```js
{
  id: 101,
  name: "Vintage Wooden Chair",
  category: "Furniture",
  condition: "Very good",
  price: 120,
  retail: 260,
  location: "Los Angeles, CA",
  description: "A solid wooden chair with light wear and a warm natural finish.",
  image: "products/images/wooden-chair.jpg"
},
```

注意事项：

- 每件商品的 `id` 必须不同。
- `category` 使用 `Furniture`、`Tech`、`Fashion` 或 `Home`。
- `price` 是出售价格，`retail` 是原价，只填写数字，不需要 `$`。
- 英文内容需要放在英文双引号中。
- 除最后一件商品外，每个商品块结尾需要保留英文逗号。

修改并保存 `catalog.js` 后，刷新网页即可看到新商品。
