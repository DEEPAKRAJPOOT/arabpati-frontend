'use client';
import React from 'react';
import useCms from '../../hooks/useCms';
import Loading from '../../loading';

const CmsLink = () => {
  const { cmsData, cmsLoading, moveToSlug } = useCms();

  const DEFAULT_LOCALE = 'EN';
  const cmsContent = [
    {
      heading: 'Casino',
      components: ['Promotions', 'Slots', 'Dice', 'Limbo', 'Plinko', 'Tower'],
    },
    {
      heading: 'My Account',
      components: ['My Info', 'Setting', 'Faucet', 'Transaction', 'Affiliate'],
    },
    {
      heading: 'Features',
      components: [
        'Chest & Card',
        'Task List',
        'Tickets',
        'Vault',
        'Install App',
      ],
    },
    // {
    //   heading: 'Support',
    //   components: [
    //     'FAQ',
    //     'Provably Fair',
    //     'Vip Rules',
    //     'Terms of use',
    //     'Live Support',
    //   ],
    // },
    {
      heading: 'Community',
      components: ['twitter', 'Telegram'],
    },
  ];

  return (
    <div className="container mx-auto px-4 text-white font-bold mt-4">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {cmsContent.map((section, index) => (
          <div key={index} className="flex flex-col">
            <h3 className="text-base mb-4">{section.heading}</h3>
            <ul>
              {section.components.map((component, ind) => (
                <li
                  key={ind}
                  className="mb-2 text-slate-500 text-sm cursor-pointer hover:text-white"
                >
                  {component}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col">
          <h3 className="text-base mb-4">Support</h3>
          {cmsLoading && <Loading />}
          <ul>
            {cmsData?.map(({ cmsPageId, slug, title = {} }) => (
              <li
                key={cmsPageId}
                onClick={() => moveToSlug(slug)}
                className="mb-2 text-slate-500 text-sm cursor-pointer hover:text-white"
              >
                {title[DEFAULT_LOCALE] || title?.EN}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CmsLink;
