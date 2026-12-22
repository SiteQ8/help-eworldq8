<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="eWorld Help">
  </picture>
</p>
<!-- /logo -->

# eWorld Help

A help site for everyday computer problems, in English and Arabic: guides you can follow yourself, a search over them in either language, two questions that lead to the likely cause, and a form that writes an email for you.

Live at [help.eworldq8.com](https://help.eworldq8.com). A link with `?lang=ar` opens the Arabic side, and the choice is kept on the next page.

<p align="center"><img src="about/shot-en.webp" width="720" alt="The home page: Something broken? and a search box"></p>

## What is on it

- **Fourteen guides** in six topics: computers, phones, websites, files, Wi-Fi and scams. Each one gives its steps in the order they should be done and ends with when to stop and ask.
- **Search** over titles, summaries and keywords in both languages at once. Arabic letter variants and diacritics are treated as one, so either spelling finds the guide.
- **Two questions**, 24 paths in all. Each answer says what the problem usually is and what to try first, and says that it is not a diagnosis.
- **A form** that opens an email in the visitor's own mail app with what they typed. There is no server behind it, so nothing is sent until they send it.

## How it is built

The site is plain files with no framework. The guides are in `content/guides.py`, and `tools/build.py` writes one page for each guide, the list of guides and `search.json`. The output is committed, so GitHub Pages serves it as it is.

| Path | What it holds |
| --- | --- |
| `content/guides.py` | The guides, in both languages |
| `assets/data.js` | The words of the home page, the services, the two questions and the contact details |
| `assets/site.js` | The language of every page |
| `assets/app.js` | The home page: search, topics, questions and form |
| `assets/styles.css` | The styles of every page |
| `tools/` | The build, the checks and the browser tests |

## After a change

```bash
python3 tools/build.py        # after editing content/guides.py
python3 tools/preflight.py    # 14 checks
node tools/test-interface.js  # the pages in a real browser, needs playwright
```

The checks fail when a page is older than its content, when a string is missing in one language, when a path of the two questions has no answer, or when a price or a promise appears that nobody agreed to.

## What it leaves out

The phone number, WhatsApp, hours and address in `assets/data.js` are `null`, and they do not show until they are filled in. There are no prices on the site.

<!-- about -->
## About

A help site for problems with computers, phones and websites, with guides in Arabic and English you can follow yourself and two questions that lead to the likely cause. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. Every guide gives its steps in order and ends with when to stop and ask, because the wrong step can ruin what could still have been fixed.

<div dir="rtl">

## عن الأداة

موقع يساعدك في مشكلات الحاسوب والهاتف والموقع الإلكتروني، فيه أدلة بالعربية والإنجليزية تتبعها بنفسك وسؤالان يقربانك من السبب.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

كتبت خطوات كل دليل بترتيبها، وفي آخره متى تتوقف وتسأل، لأن الخطوة الخطأ قد تتلف ما كان إصلاحه ممكنا.

</div>
<!-- /about -->

## Pictures and licence

The photographs come from Wikimedia Commons under licences that allow commercial use. The originals are in `assets/`, with their authors and licences in `assets/credits.json`, and the footer of every page credits them. The eWorld name and logo belong to eWorld.
