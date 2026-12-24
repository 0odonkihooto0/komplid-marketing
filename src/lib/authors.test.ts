import { describe, expect, it } from 'vitest';
import { getAllBlogPosts } from '@/content-loader/blog';
import { AUTHORS, DEFAULT_AUTHOR, authorPath, authorPersonNode, findAuthor, getAuthorBySlug } from './authors';

describe('авторы', () => {
  it('слаги уникальны и годятся в адрес', () => {
    const slugs = AUTHORS.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it('автор находится и по имени, и по слагу — без учёта регистра и пробелов по краям', () => {
    expect(findAuthor('Вячеслав Бутримов')).toBe(DEFAULT_AUTHOR);
    expect(findAuthor('  вячеслав бутримов ')).toBe(DEFAULT_AUTHOR);
    expect(findAuthor('vyacheslav-butrimov')).toBe(DEFAULT_AUTHOR);
    expect(getAuthorBySlug('vyacheslav-butrimov')).toBe(DEFAULT_AUTHOR);
  });

  it('неизвестное имя не подменяется автором по умолчанию', () => {
    expect(findAuthor('Комплид')).toBeUndefined();
    expect(findAuthor(undefined)).toBeUndefined();
    expect(getAuthorBySlug('net-takogo')).toBeUndefined();
  });

  it('у каждой статьи блога автор — человек из списка', async () => {
    // Упал — во frontmatter статьи опечатка в имени или автора нет в authors.ts:
    // без этого статья выйдет без ссылки на автора и без разметки «человек»
    const posts = await getAllBlogPosts();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(findAuthor(post.author), `автор статьи ${post.slug}: «${post.author}»`).toBeDefined();
    }
  });

  it('разметка называет человека и ведёт на его страницу', () => {
    const node = authorPersonNode(DEFAULT_AUTHOR);
    expect(node['@type']).toBe('Person');
    expect(node.name).toBe('Вячеслав Бутримов');
    expect(node.url).toBe(`https://komplid.ru${authorPath(DEFAULT_AUTHOR)}`);
    expect(node['@id']).toBe(`${node.url}#person`);
  });

  it('марка в текстах об авторе написана по-русски и в кавычках', () => {
    for (const author of AUTHORS) {
      const text = [author.role, author.lead, ...author.bio].join(' ');
      expect(text).not.toMatch(/Komplid|КОМПЛИД/);
      expect(text).toContain('«Комплид»');
    }
  });
});
