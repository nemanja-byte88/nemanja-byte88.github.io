#!/usr/bin/env python3
"""NB Digital Labs: makes the language folders (sr/, es/, ...) from the English pages in the root.

Run it from the repo root after any change to index.html, projects.html or work.html:
    python build.py
It writes sr/index.html, sr/projects.html, sr/work.html, es/..., and sitemap.xml.
To add a language: create lang-xx.js, add "xx" to LANGS here and in i18n.js (LANGS), and add its
link to the dropdown (data-l="xx") in the three pages. offer.html is not copied (it follows the offer's language).
"""
import re, os, sys


def rd(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def wr(path, text):
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)

SITE = 'https://nbdigitallabs.net'
LANGS = ['sr', 'es', 'de', 'it']                         # English stays in the root
PAGES = ['index.html', 'projects.html', 'work.html', 'privacy.html']
EXTRA = ['tools/site-check/']                             # single-language pages, listed in the sitemap as they are
LOCALE = {'sr': 'sr_RS', 'es': 'es_419', 'de': 'de_DE', 'it': 'it_IT'}
ROOT = os.path.dirname(os.path.abspath(__file__))


def norm(s):
    s = s.replace('‘', "'").replace('’', "'").replace('“', '"').replace('”', '"')
    return re.sub(r'\s+', ' ', s).strip().lower()


def load_pairs(lang):
    """Reads the ["English", "translation"] pairs of lang-xx.js (both quote styles)."""
    txt = rd(os.path.join(ROOT, 'lang-%s.js' % lang))
    q = r'''(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')'''
    out = {}
    for m in re.finditer(r'\[\s*' + q + r'\s*,\s*' + q + r'\s*\]', txt):
        a = m.group(1) if m.group(1) is not None else m.group(2)
        b = m.group(3) if m.group(3) is not None else m.group(4)
        un = lambda s: re.sub(r'\\(.)', r'\1', s)
        out[norm(un(a))] = un(b)
    return out


def esc(s):
    return s.replace('&', '&amp;').replace('"', '&quot;')


def unesc(s):
    return s.replace('&quot;', '"').replace('&amp;', '&')


def build(page, lang, T):
    s = rd(os.path.join(ROOT, page))
    base = '/' if page == 'index.html' else '/' + page
    own = SITE + '/' + lang + base
    s = s.replace('<html lang="en">', '<html lang="%s">' % lang, 1)

    # addresses: files and scripts from the root, page links to the same language
    s = re.sub(r'(["\'(,])(assets/|hero-bg)', r'\1/\2', s)  # comma: lists of image paths in one string
    s = re.sub(r'(["\'])i18n\.js(["\'])', r'\1/i18n.js\2', s)

    def link(m):
        name = m.group(2)
        return m.group(1) + '/' + lang + ('/' if name == 'index' else '/' + name + '.html') + m.group(3)
    s = re.sub(r'(["\'])(index|projects|work|privacy)\.html(["\'#?])', link, s)

    # own canonical address, translated title and meta tags
    s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % own, s, count=1)
    s = re.sub(r'(<meta property="og:type" content="website">)', r'\1<meta property="og:locale" content="%s"><meta property="og:url" content="%s">' % (LOCALE.get(lang, lang), own), s, count=1)

    def tr_title(m):
        t = T.get(norm(unesc(m.group(1))))
        return '<title>%s</title>' % (esc(t).replace('&quot;', '"') if t else m.group(1))
    s = re.sub(r'<title>(.*?)</title>', tr_title, s, count=1, flags=re.S)

    def tr_meta(m):
        t = T.get(norm(unesc(m.group(2))))
        return m.group(1) + (esc(t) if t else m.group(2)) + '"'
    s = re.sub(r'(<meta name="description" content=")([^"]*)"', tr_meta, s)
    s = re.sub(r'(<meta property="og:(?:title|description)" content=")([^"]*)"', tr_meta, s)

    os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
    wr(os.path.join(ROOT, lang, page), s)


def sitemap():
    urls = []
    for p in PAGES:
        path = '' if p == 'index.html' else p
        urls.append(('' + '/' + path, ''))
        for l in LANGS:
            urls.append(('/' + l + '/' + path, ''))
    alt = lambda path: ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (l, SITE + ('' if l == 'en' else '/' + l) + '/' + path) for l in ['en'] + LANGS)
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for p in PAGES:
        path = '' if p == 'index.html' else p
        for l in ['en'] + LANGS:
            out.append('<url><loc>%s</loc>%s</url>' % (SITE + ('' if l == 'en' else '/' + l) + '/' + path, alt(path)))
    for path in EXTRA:
        out.append('<url><loc>%s</loc></url>' % (SITE + '/' + path))
    out.append('</urlset>')
    wr(os.path.join(ROOT, 'sitemap.xml'), '\n'.join(out) + '\n')


if __name__ == '__main__':
    for l in LANGS:
        T = load_pairs(l)
        for p in PAGES:
            build(p, l, T)
            print('made', l + '/' + p)
    sitemap()
    print('made sitemap.xml')
