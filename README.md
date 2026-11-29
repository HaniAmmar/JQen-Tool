# JQen Tool

A playground for [Qentem Engine](https://github.com/HaniAmmar/Qentem-Engine) templates. Write a template, paste some JSON, and see the rendered result right away.

**[Open the live tool](https://haniammar.github.io/JQen-Tool)**

## How to use

1. Write or paste a template into **Template**.
2. Paste your data into **JSON**.
3. Press **Render Template**. The rendered HTML appears in **Result**.

Rendering runs locally in your browser through WebAssembly, using [JQen](https://github.com/HaniAmmar/JQen).

## Example

Template:

```
<h2>Hello, {var:name}!</h2>
<ul>
<loop set="langs" value="lang">
    <li>{var:lang}</li>
</loop>
</ul>
<p>{if case="{var:count} >= 2" true="Two or more." false="Fewer than two."}</p>
```

JSON:

```json
{"name":"JQen","langs":["C++","WebAssembly"],"count":2}
```

Result (blank lines removed):

```html
<h2>Hello, JQen!</h2>
<ul>
    <li>C++</li>
    <li>WebAssembly</li>
</ul>
<p>Two or more.</p>
```

## Template syntax

Variables, loops, conditions, and math are covered in the [template reference](https://github.com/HaniAmmar/Qentem-Engine/blob/main/Documentation/Template.md). JQen's README has a short example of each: [JQen Usage](https://github.com/HaniAmmar/JQen#usage).

## Run it locally

```shell
git clone https://github.com/HaniAmmar/JQen-Tool.git
cd JQen-Tool
python3 -m http.server
```

Then open `http://localhost:8000`. Serve the folder over HTTP, because browsers will not load the WebAssembly module from `file://`.

## Built with

- [JQen](https://github.com/HaniAmmar/JQen): the WebAssembly build of the engine.
- [Qentem Engine](https://github.com/HaniAmmar/Qentem-Engine): the C++ template engine behind it.
