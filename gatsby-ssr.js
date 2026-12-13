import React from 'react';
import site from './site.config';

// The fonts, the stylesheet and every other head line the pages share
const DocumentHead = () => (
<>
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
<link href="https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500&family=Outfit:wght@400;500;600&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />

<link rel="stylesheet" href="/assets/css/styles.css" />
<link rel="preload" href="/assets/js/main.js" as="script" />
</>
);

// The services' scripts, after the app
const ServiceScripts = () => (
<>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#b0233f" data-button-text-color="#FFFFFF"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
);

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents, setPostBodyComponents }) => {
  setHtmlAttributes({ lang: 'en' });
  setHeadComponents([<DocumentHead key="document-head" />]);
  setPostBodyComponents([<ServiceScripts key="service-scripts" />]);
};
