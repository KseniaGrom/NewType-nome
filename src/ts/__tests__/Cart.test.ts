import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';

describe('Корзина с разными типами товаров', () => {
    test('должен добавлять фильм в корзину', () => {
        const cart = new Cart();
        const movie = new Movie(
            1010,
            'Мстители',
            500,
            2012,
            'США',
            'Avengers Assemble!',
            'фантастика, боевик',
            137
        );

        cart.add(movie);
        
        expect(cart.items).toContainEqual(movie);
        expect(cart.items.length).toBe(1);
    });

    test('должен содержать товары разных типов', () => {
        const cart = new Cart();
        
        const book = new Book(1001, 'Война и мир', 'Лев Толстой', 2000, 1225);
        const album = new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900);
        const movie = new Movie(
            1010,
            'Мстители',
            500,
            2012,
            'США',
            'Avengers Assemble!',
            'фантастика, боевик',
            137
        );

        cart.add(book);
        cart.add(album);
        cart.add(movie);

        expect(cart.items.length).toBe(3);
        
        expect(cart.items[0]).toBeInstanceOf(Book);
        expect(cart.items[1]).toBeInstanceOf(MusicAlbum);
        expect(cart.items[2]).toBeInstanceOf(Movie);
    });

    test('должен возвращать копию массива items, а не оригинал', () => {
        const cart = new Cart();
        const movie = new Movie(
            1010,
            'Мстители',
            500,
            2012,
            'США',
            'Avengers Assemble!',
            'фантастика, боевик',
            137
        );

        cart.add(movie);
        
        const items = cart.items;
        items.pop();
        
        expect(cart.items.length).toBe(1);
        expect(items).not.toBe(cart.items);
    });
});