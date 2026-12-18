import React from "react";

import Layout from "../components/layout";
import MyImage from "../components/image";
import Email from "../components/email";
import SNS from "../components/sns";
import SEO from "../components/seo";
import A from "../components/A";

import propTypes from "../components/defaultPropTypes";

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <h1>神田 哲也</h1>
    <p>
      准教授
      <br />
      <A href="https://www.ndsu.ac.jp/department/information-design/">ノートルダム清心女子大学 情報デザイン学部 情報デザイン学科</A>
      <br />
      <A href="https://ndsu-sel.github.io/">ソフトウェア工学研究室</A>
    </p>
    <p>（大阪大学 大学院情報科学研究科 招へい教員）</p>
    <div style={{ maxWidth: `300px`, marginBottom: `1.45rem` }}>
      <MyImage />
    </div>
    <Email />
    <SNS />
  </Layout>
);

IndexPage.propTypes = propTypes;

export function Head() {
  return <SEO title="ホーム" lang="ja" />;
}

export default IndexPage;
