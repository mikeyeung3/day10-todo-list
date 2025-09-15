import { NavLink, Outlet, useLocation } from "react-router";
import { Layout, Menu } from "antd";

const { Header, Content } = Layout;

export function DefaultLayout() {
  const location = useLocation();

  const items = [
    { key: "/", label: <NavLink to="/">Home</NavLink> },
    { key: "/todos/done", label: <NavLink to="/todos/done">Done Todos</NavLink> },
    { key: "/about-us", label: <NavLink to="/about-us">About Us</NavLink> },
  ];

  const selectedKey =
    items.map((i) => i.key)
    .filter(key => key === "/"
        ? location.pathname === "/"
        : location.pathname === key || location.pathname.startsWith(key + "/")
    )
    .sort((a, b) => b.length - a.length)[0] || "/";

  return (
    <Layout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={items}
        />
      </Header>
      <Content style={{ padding: 24 }}>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <Outlet />
        </div>
      </Content>
    </Layout>
  );
}
