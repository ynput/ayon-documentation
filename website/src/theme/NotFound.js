import React, {useEffect} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import {PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import SearchBar from '@theme/SearchBar';
import {track} from '@site/src/components/PageRating';

const sections = [
  ['AYON', '/docs/reference/ayon/how-ayon-works'],
  ['Running a production', '/docs/guides/production'],
  ['Pipeline', '/docs/reference/pipeline'],
  ['Ynput Cloud', '/docs/reference/ynput-cloud'],
  ['Addons', '/docs/reference/addons'],
  ['Developer', '/docs/developer'],
];

export default function NotFound() {
  // Plausible records the path of the event, so the 404 goal lists the missing URLs.
  useEffect(() => track('404'), []);

  return (
    <>
      <PageMetadata
        title={translate({
          id: 'theme.NotFound.title',
          message: 'Page Not Found',
        })}
      />
      <Layout>
        <main className="container margin-vert--xl">
          <div className="row">
            <div className="col col--6 col--offset-3">
              <h1 className="hero__title">
                <Translate
                  id="theme.NotFound.title"
                  description="The title of the 404 page">
                  Page Not Found
                </Translate>
              </h1>
              <p>This page doesn't exist. Search for what you need, or start from one of the sections.</p>
              <div className="searchBarBox home">
                <SearchBar avoidKeyboardShortcuts />
              </div>
              <ul className="margin-top--lg">
                {sections.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </Layout>
    </>
  );
}
