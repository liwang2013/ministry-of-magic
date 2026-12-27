# Ministry of Magic

[English](README.md) · **简体中文**

<a href="https://liwang2013.github.io/ministry-of-magic/"><img src="screenshots/banner.webp" width="100%" alt="打开在线 3D 画廊:九个 AI 生成的魔法部世界轮流展示"></a>

<p align="center"><a href="https://liwang2013.github.io/ministry-of-magic/"><b>👆 点击图片打开在线画廊,走进全部 9 个世界 →</b></a></p>

这是一个可视化的**大模型评测**:九个模型拿到同一段提示词,各自用一个 HTML 文件生成程序化的 **Three.js** 世界:1920 年代巴黎的隐秘巫师街区、绿焰缭绕的新艺术风格地铁站,以及 1990 年代的地下魔法部大厅。

[画廊](#画廊) · [提示词](#提示词) · [模型对比](#模型对比) · [看什么](#看什么) · [本地运行](#本地运行)

## 画廊

点击截图在浏览器里探索对应的世界,点击模型名查看 HTML 源码。左:巴黎街区;右:魔法部大厅。

### Anthropic

#### [Claude Opus 5.6](claude-opus-5.6.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/claude-opus-5.6.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-paris.jpg" alt="Claude Opus 5.6: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/claude-opus-5.6.html"><img src="screenshots/claude-opus-5.6-atrium.jpg" alt="Claude Opus 5.6: 魔法部大厅"></a></td>
  </tr>
</table>

#### [Claude Sonnet 5.6](claude-sonnet-5.6.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/claude-sonnet-5.6.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-paris.jpg" alt="Claude Sonnet 5.6: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/claude-sonnet-5.6.html"><img src="screenshots/claude-sonnet-5.6-atrium.jpg" alt="Claude Sonnet 5.6: 魔法部大厅"></a></td>
  </tr>
</table>

### OpenAI

#### [GPT 6.3 Astra](gpt-6.3-astra.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/gpt-6.3-astra.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-paris.jpg" alt="GPT 6.3 Astra: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gpt-6.3-astra.html"><img src="screenshots/gpt-6.3-astra-atrium.jpg" alt="GPT 6.3 Astra: 魔法部大厅"></a></td>
  </tr>
</table>

#### [GPT 6.2 Sol](gpt-6.2-sol.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/gpt-6.2-sol.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-paris.jpg" alt="GPT 6.2 Sol: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gpt-6.2-sol.html"><img src="screenshots/gpt-6.2-sol-atrium.jpg" alt="GPT 6.2 Sol: 魔法部大厅"></a></td>
  </tr>
</table>

### Google

#### [Gemini Helium](gemini-helium.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/gemini-helium.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gemini-helium.html"><img src="screenshots/gemini-helium-paris.jpg" alt="Gemini Helium: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gemini-helium.html"><img src="screenshots/gemini-helium-atrium.jpg" alt="Gemini Helium: 魔法部大厅"></a></td>
  </tr>
</table>

#### [Gemini 4 Neon](gemini-4-neon.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/gemini-4-neon.html)

> 它的默认镜头正对一堵墙,请在 Camera Views 里选 **Street**。

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-paris.jpg" alt="Gemini 4 Neon: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/gemini-4-neon.html"><img src="screenshots/gemini-4-neon-atrium.jpg" alt="Gemini 4 Neon: 魔法部大厅"></a></td>
  </tr>
</table>

### DeepSeek

#### [DeepSeek V4.1 Flash 1214](deepseek-v4.1-flash-1214.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/deepseek-v4.1-flash-1214.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-paris.jpg" alt="DeepSeek V4.1 Flash 1214: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/deepseek-v4.1-flash-1214.html"><img src="screenshots/deepseek-v4.1-flash-1214-atrium.jpg" alt="DeepSeek V4.1 Flash 1214: 魔法部大厅"></a></td>
  </tr>
</table>

### Meta

#### [Muse Spark 1.3](muse-spark-1.3.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/muse-spark-1.3.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-paris.jpg" alt="Muse Spark 1.3: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/muse-spark-1.3.html"><img src="screenshots/muse-spark-1.3-atrium.jpg" alt="Muse Spark 1.3: 魔法部大厅"></a></td>
  </tr>
</table>

### xAI

#### [Grok Bot](grok-bot.html) · [▶ 在线体验](https://liwang2013.github.io/ministry-of-magic/grok-bot.html)

<table>
  <tr>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/grok-bot.html"><img src="screenshots/grok-bot-paris.jpg" alt="Grok Bot: 巴黎街区"></a></td>
    <td width="50%"><a href="https://liwang2013.github.io/ministry-of-magic/grok-bot.html"><img src="screenshots/grok-bot-atrium.jpg" alt="Grok Bot: 魔法部大厅"></a></td>
  </tr>
</table>

## 提示词

> Build a web app called "Procedural 3D Theme World Generator: Ministry of Magic Edition". Its product quality, interaction design and visual polish should match the Procedural City Generator in OpenAI's official Showcase.

完整需求见 [prompt.md](prompt.md)(英文原文),要点:

- **两个一眼可辨的场景**,由转场连接:室外巴黎街区与室内魔法部大厅
- **全部由代码生成**:不使用外部模型或在线贴图
- **实时编辑面板**:场景、布局、氛围、灯光、镜头
- **种子化生成**:相同种子重建相同世界
- **点击施法**:橱窗和壁炉有特效反馈
- **模型自测**,普通笔记本目标 45+ FPS

## 模型对比

| 模型 | HTML 大小 (KB) | 行数 | Three.js | 可离线运行 |
| :--- | ---: | ---: | :--- | :--- |
| [Claude Opus 5.6](claude-opus-5.6.html) | 1,195.3 | 7,353 | r188 | 是 |
| [Claude Sonnet 5.6](claude-sonnet-5.6.html) | 636.3 | 224 | r128 | 是 |
| [GPT 6.3 Astra](gpt-6.3-astra.html) | 567.1 | 4,070 | r180 | 是 |
| [GPT 6.2 Sol](gpt-6.2-sol.html) | 526.8 | 3,878 | r160 | 是 |
| [Gemini Helium](gemini-helium.html) | 156.5 | 3,321 | r128 | 否(依赖 CDN) |
| [Gemini 4 Neon](gemini-4-neon.html) | 138.5 | 3,738 | r164 | 否(依赖 CDN) |
| [DeepSeek V4.1 Flash 1214](deepseek-v4.1-flash-1214.html) | 934.7 | 4,489 | r160 | 是 |
| [Muse Spark 1.3](muse-spark-1.3.html) | 4,738.3 | 2,535 | r186 | 是 |
| [Grok Bot](grok-bot.html) | 675.8 | 5,033 | r188 | 是 |

大小和行数包含内嵌的库代码,不代表模型实际写了多少。1 KB = 1,000 字节。这里不打分、不排名,请打开各个世界自己判断。

## 看什么

- **辨识度**:遮住标题,还能分清巴黎街道和地下大厅吗?
- **转场**:地铁站壁炉是否真的把你从一个世界送到另一个?
- **实时控制**:每个滑块是否都能不刷新就改变场景?
- **可复现**:重新生成后再填回旧种子,是不是同一个世界?
- **镜头**:手动调整后是否不会弹回?场景是否铺满画面?
- **性能**:在你的机器上能稳定 45 FPS 吗?

## 本地运行

```bash
git clone https://github.com/liwang2013/ministry-of-magic.git
```

用浏览器打开 `index.html` 或任意模型的 `.html` 文件即可,无需构建。Claude Opus 5.6、Claude Sonnet 5.6、GPT 6.3 Astra、GPT 6.2 Sol、DeepSeek V4.1 Flash 1214、Muse Spark 1.3 和 Grok Bot 可离线运行;两个 Gemini 页面从 CDN 加载 Three.js。

`scripts/banner.mjs` 可重新生成顶部的动态横幅(需要 `img2webp`)。`scripts/screenshot.mjs` 可重新生成截图(先 `npm i puppeteer-core`,再 `node scripts/screenshot.mjs`)。截图使用各页面的默认镜头;唯一例外是 Gemini 4 Neon 的巴黎视图,它的默认镜头正对一堵墙,因此使用了自带的 Street 镜头。

九个模型的产出按原样发布,只改了文件名。

## 免责声明

非官方、非商业的同人概念与模型对比项目,与 Warner Bros.、Universal、J.K. Rowling 及各模型厂商均无关联,也未获其认可。
