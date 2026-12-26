import React from 'react';
import { Menu } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import items from './MenuItems';

// all menu items, including the ones nested inside submenus
const flatten = list => list.flatMap(item => [item, ...flatten(item.children || [])]);
const allItems = flatten(items);

const Header = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    // highlight the item that matches the current URL, preferring top-level items
    const selected = [...items, ...allItems].find(item => item.redirect === pathname);

    const onClick = e => {
        const clicked = allItems.find(item => item.key === e.key);
        if (clicked?.redirect) navigate(clicked.redirect);
    };

    return <Menu onClick={onClick} selectedKeys={selected ? [selected.key] : []} mode="horizontal" items={items} />;
};

export default Header;
