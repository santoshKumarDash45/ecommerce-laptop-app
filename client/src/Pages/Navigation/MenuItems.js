import { AppstoreOutlined,  UserAddOutlined,  UserOutlined, SettingOutlined} from '@ant-design/icons';

const items = [
  {
    label: 'Home',
    key: 'home',
    icon: <AppstoreOutlined/>,
    redirect: '/'
  },
  {
    label: 'Username',
    icon: <SettingOutlined />,
    children: [
      {
        type: 'group',
        children: [
          { label: 'Dashboard', key: 'user-dashboard', redirect: '/dashboard' },
          { label: 'Logout', key: 'user-logout', redirect: '/logout' },
        ],
      },
    ],
  },
  {
    label: 'Register',
    key: 'register',
    icon: <UserAddOutlined/>,
    className: 'ms-auto', 
    redirect: '/register'
  },
  {
    label: 'Login',
    key: 'login',
    icon: <UserOutlined/>,
    redirect: '/login'
  },
];

export default items;
