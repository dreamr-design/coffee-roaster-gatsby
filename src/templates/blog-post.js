import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/layout';
import { toPost } from '../lib/post';

export const query = graphql`
  query BlogPost($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      ...PostFields
    }
  }
`;

export function Head({ data }) {
  const post = toPost(data.markdownRemark);
  return (
    <>
      <title>{post.title}</title>
      <meta name="description" content={post.description} />
    </>
  );
}

export default function BlogPost({ data, location }) {
  const post = toPost(data.markdownRemark);
  return (
    <Layout location={location}>
<main id="main">
  <article className="post">
    <header className="page-hero post-hero">
      <div className="wrap post-wrap">
        <p className="kicker">The journal</p>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <p className="post-meta"><span>Brasswick Roasting Co.</span><span>{post.date}</span></p>
      </div>
    </header>

    <div className="wrap post-wrap">
      <img className="post-lead" src={post.cover} alt={post.alt} width="1200" height="720" />

      <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

      <p className="post-back"><a href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
    </div>
  </article>
</main>
    </Layout>
  );
}
