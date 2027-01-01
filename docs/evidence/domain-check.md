# 域名候选实查记录

- 日期：2027-01-01（19:50 前后）
- 实查方法：Verisign 官方 RDAP（`.com`：`https://rdap.verisign.com/com/v1/domain/<域名>`；`.net`：`https://rdap.verisign.com/net/v1/domain/<域名>`）。HTTP 404 = 注册局未查到注册记录（可注册）；HTTP 200 = 已注册。对照测试：`google.com` 返回 HTTP 200。
- 说明：可用性为实查当时结果，注册前请以注册商结账页复核；年费为各注册商公开页面报价（USD），以结账页为准。

## 可用性实查（RDAP）

| 域名 | RDAP HTTP 状态 | 结论 |
| --- | --- | --- |
| bluejetfurniture.com | 404 | 可注册 |
| bluejet-intl.com | 404 | 可注册 |
| bluejetcabinets.com | 404 | 可注册 |
| bluejetcabinet.com | 404 | 可注册 |
| bluejetfurn.com | 404 | 可注册 |
| bluejet-furniture.com | 404 | 可注册（备选） |
| bluejethome.com | 404 | 可注册（备选） |
| bluejetfurniture.net | 404（.net RDAP） | 可注册（备选） |
| bluejetgroup.com | 200 | 已注册，不可用 |

## 年费参考（页面抓取，2027-01-01）

| 注册商 | .com 首年 | .com 续费 | 来源 |
| --- | --- | --- | --- |
| Namecheap | $12.08/年（促销价，原价 $15.98） | $19.98/年 | https://www.namecheap.com/domains/registration/ （页面另列 .net 首年 $12.48 / 续费 $18.58；可能有 $0.20 ICANN 费，以结账页为准） |
| Cloudflare Registrar | 按成本价（at cost，无加价；具体金额登录后在域名搜索页显示） | 按成本价 | https://www.cloudflare.com/products/registrar/ |
| TLD-List 聚合（2027-01-01 抓取） | Spaceship $10.88（促销）；Namecheap 含 ICANN 费 $12.28 | Spaceship $10.38；Namecheap 含 ICANN 费 $20.18 | https://tld-list.com/tld/com |

## 推荐

- 首选：`bluejetfurniture.com`（品牌 + 品类一眼看懂；可注册）。
- 备选：`bluejetcabinets.com`（产品聚焦）、`bluejet-intl.com`（公司简称）。
- 注册商建议：Namecheap（首年 $12.08，续费 $19.98）或 Cloudflare Registrar（成本价，需使用 Cloudflare DNS）。未付款、未注册，等主人确认。
