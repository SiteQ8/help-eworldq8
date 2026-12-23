# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> eWorld Help

<!-- film -->
![Ten seconds of eWorld Help: the word coffee typed in the search opens the guide for a spilled drink, with what to do now and when to stop and ask](about/flow.gif)

A problem with your computer or phone? Fix it yourself.

**[Open it](https://help.eworldq8.com/)** | [How it works](https://help.eworldq8.com/about/) | [بالعربية](#بالعربية)
<!-- /film -->

A help site for everyday computer problems, in English and Arabic: guides you can follow yourself, a search over them in either language, two questions that lead to the likely cause, and a form that writes an email for you.

A link with `?lang=ar` opens the Arabic side, and the choice is kept on the next page.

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
## The author

eWorld Help is the work of [Ali AlEnezi](https://3li.info) at eWorld, a senior security architect in Kuwait. [His other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من موقع المساعدة، تكتب كلمة قهوة في البحث فيفتح دليل السائل المنسكب، وفيه ما تفعله الآن ومتى تتوقف وتسأل](about/flow-ar.gif)

مشكلة في الكمبيوتر أو الهاتف؟ حلها بنفسك.

**[افتحها](https://help.eworldq8.com/)** | [شرحها](https://help.eworldq8.com/about/ar/)
<!-- /film-ar -->

موقع لمشكلات الحاسوب والهاتف والموقع الإلكتروني، فيه أربعة عشر دليلا تتبعها بنفسك وسؤالان يقربانك من السبب، وفي آخر كل دليل متى تتوقف وتسأل، لأن الخطوة الخطأ قد تتلف ما كان إصلاحه ممكنا.

الموقع من عمل [علي العنزي](https://3li.info) في eWorld، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواته](https://github.3li.info/ar/).

</div>
<!-- /about -->

## Pictures and licence

The photographs come from Wikimedia Commons under licences that allow commercial use. The originals are in `assets/`, with their authors and licences in `assets/credits.json`, and the footer of every page credits them. The eWorld name and logo belong to eWorld.
