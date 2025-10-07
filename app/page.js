"use client";

import React from "react";
import { Layout, Tabs, Collapse, Typography } from "antd";
import "./globals.css";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

export default function TabsCollapsePage() {
  const items = [
    {
      key: "1",
      label: "Profile",
      children: (
        <>
          <Title level={4}>User Profile</Title>
          <Paragraph>
            Name: Hernando Alvoro <br />
            Class: 10 RPL <br />
            School: SMK 1 <br />
            Interests: Coding, Basketball, and Growth Development
          </Paragraph>
        </>
      ),
    },
    {
      key: "2",
      label: "Settings",
      children: (
        <>
          <Title level={4}>Settings</Title>
          <Paragraph>
            You can customize your preferences here, such as notifications,
            privacy, and theme settings.
          </Paragraph>
        </>
      ),
    },
    {
      key: "3",
      label: "Help",
      children: (
        <>
          <Title level={4}>Help & FAQ</Title>
          <Collapse accordion>
            <Panel header="FAQ 1" key="1">
              <Paragraph>
                <strong>Q:</strong> How to use this website?<br />
                <strong>A:</strong> Just explore using the tabs above to see
                different sections.
              </Paragraph>
            </Panel>
            <Panel header="FAQ 2" key="2">
              <Paragraph>
                <strong>Q:</strong> How can I contact support?<br />
                <strong>A:</strong> You can reach us via email at
                support@example.com or through the contact section.
              </Paragraph>
            </Panel>
          </Collapse>
        </>
      ),
    },
  ];

  return (
    <Layout className="layout">
      <Header className="header">My Ant Design Tabs & Collapse Page</Header>

      <Content style={{ padding: "30px 50px", background: "#fff" }}>
        <Tabs defaultActiveKey="1" items={items} />
      </Content>

      <Footer className="footer">© 2025 Hernando - SMK 1 RPL</Footer>
    </Layout>
  );
}
