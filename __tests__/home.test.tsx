import { render, screen, within } from '@testing-library/react';
import Home, { HOME_TITLE } from '@/app/home';

const NAME = 'Herris Suhendra';

describe('Home: nilai "Herris Suhendra" di berbagai tag HTML', () => {
  beforeEach(() => {
    render(<Home />);
  });

  it('konstanta HOME_TITLE harus persis "Herris Suhendra"', () => {
    expect(HOME_TITLE).toBe(NAME);
  });

  // ---- Heading ----
  it('<h1> -> role heading level 1', () => {
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(NAME);
  });

  it('<h2> -> role heading level 2', () => {
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(NAME);
  });

  // ---- Landmark ----
  it('<header> -> role banner', () => {
    expect(within(screen.getByRole('banner')).getByRole('heading', { level: 1 })).toHaveTextContent(NAME);
  });

  it('<main> -> role main', () => {
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('<footer> -> role contentinfo', () => {
    expect(screen.getByRole('contentinfo').textContent).toBe(NAME);
  });

  it('<nav> -> role navigation', () => {
    const nav = screen.getByRole('navigation', { name: `nav ${NAME}` });
    expect(within(nav).getByRole('link').textContent).toBe(NAME);
  });

  it('<section aria-label> -> role region', () => {
    expect(screen.getByRole('region', { name: NAME })).toBeInTheDocument();
  });

  it('<article> -> role article', () => {
    expect(screen.getByRole('article', { name: `article ${NAME}` })).toBeInTheDocument();
  });

  it('<form aria-label> -> role form', () => {
    expect(screen.getByRole('form', { name: `form ${NAME}` })).toBeInTheDocument();
  });

  // ---- Teks ----
  it('<p> -> role paragraph', () => {
    expect(screen.getByRole('paragraph').textContent).toBe(NAME);
  });

  it('<blockquote> -> role blockquote', () => {
    expect(screen.getByRole('blockquote').textContent).toBe(NAME);
  });

  it('<strong> -> role strong', () => {
    expect(screen.getByRole('strong').textContent).toBe(NAME);
  });

  it('<em> -> role emphasis', () => {
    expect(screen.getByRole('emphasis').textContent).toBe(NAME);
  });

  // ---- Interaktif ----
  it('<a href> -> role link', () => {
    const links = screen.getAllByRole('link', { name: NAME });
    expect(links).toHaveLength(2); // satu di article, satu di nav
  });

  it('<button> -> role button', () => {
    expect(screen.getByRole('button', { name: NAME }).textContent).toBe(NAME);
  });

  it('<input type=text> -> role textbox (value)', () => {
    expect(screen.getByLabelText(NAME, { selector: 'input[type=text]' })).toHaveValue(NAME);
  });

  it('<textarea> -> role textbox (value)', () => {
    expect(screen.getByRole('textbox', { name: 'bio' })).toHaveValue(NAME);
  });

  it('<input type=checkbox> -> role checkbox', () => {
    expect(screen.getByRole('checkbox', { name: NAME })).not.toBeChecked();
  });

  // ---- List & Table ----
  it('<ul> -> role list, <li> -> role listitem', () => {
    const list = screen.getByRole('list');
    expect(within(list).getByRole('listitem').textContent).toBe(NAME);
  });

  it('<table> -> role table, <th scope=row> -> rowheader, <td> -> cell', () => {
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('rowheader').textContent).toBe(NAME);
    expect(screen.getByRole('cell').textContent).toBe(NAME);
  });

  // ---- Gambar ----
  it('<img alt> -> role img', () => {
    expect(screen.getByRole('img', { name: NAME })).toBeInTheDocument();
  });
});
