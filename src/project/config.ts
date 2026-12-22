type Config = { [key: string]: any }

export const config: Config = {
  app: {
    siteURLOrigin: "https://vonwright.sls.fi",
    projectNameDB: "vonwright",
    projectId: 6,
    backendBaseURL: "https://vonwright-api.sls.fi/digitaledition",
    alternateFacsimileBaseURL: "",
    i18n: {
      languages: [
        { code: "sv", label: "Svenska", region: "FI" }
      ],
      defaultLanguage: "sv",
      multilingualCollectionTableOfContents: false,
      multilingualReadingTextLanguages: [],
      multilingualNamedEntityData: false
    },
    enableRouterLoadingBar: true,
    auth: {
      enabled: false
    },
    openGraphMetaTags: {
      enabled: true,
      image: {
        sv: {
          altText: "Svartvitt fotografi av 34-årig Georg Henrik von Wright i vit skjorta och svart slips (detalj)",
          URL: "assets/images/open-graph/georg_henrik_von_wright_1950_foto_knut_erik_tranoy.jpg"
        }
      }
    },
    prebuild: {
      sitemap: true,
      staticCollectionMenus: false,
      featureBasedRoutes: true
    },
    ssr: {
      trustProxyHops: 2,
      trustedProxyAddresses: ["loopback", "linklocal", "uniquelocal"],
      collectionSideMenu: false
    }
  },
  articles: [],
  collections: {
    addTEIClassNames: false,
    useStaticCoverData: true,
    replaceImageAssetsPaths: false,
    enableLegacyIDs: false,
    enableMathJax: true,
    firstTextItem: {
      146: "146_11586", 225: "225_21793"
    },
    frontMatterPages: {
      cover: true,
      title: true,
      foreword: false,
      introduction: true
    },
    frontMatterPageDisabled: {
      cover: [],
      title: [],
      foreword: [],
      introduction: []
    },
    highlightSearchMatches: true,
    inlineIllustrations: [225],
    mediaCollectionMappings: { 225: 46 },
    order: [
      [146, 225]
    ]
  },
  ebooks: [],
  page: {
    about: {
      initialPageNode: "01"
    },
    article: {
      showTextDownloadButton: false,
      showURNButton: false
    },
    ebook: {
      showURNButton: false
    },
    elasticSearch: {
      enableFilters: true,
      enableSortOptions: false,
      filterGroupsOpenByDefault: ["Type", "Collection"],
      hitsPerPage: 15,
      indices: ["vonwright"],
      openReadingTextWithComments: false,
      textHighlightFragmentSize: 150,
      textHighlightType: "fvh",
      textTitleHighlightType: "fvh",
      typeFilterGroupOptions: ["est", "com", "inl", "tit"],
      fixedFilters: [
        {
          terms: {
            deleted: ["0"]
          }
        },
        {
          terms: {
            published: ["2"]
          }
        }
      ],
      additionalSourceFields: [],
      aggregations: {
        Type: {
          terms: {
            field: "text_type",
            size: 40,
            order: {_key: "asc"}
          }
        },
        Collection: {
          terms: {
            field: "publication_data.collection_name.keyword",
            size: 40,
            order: {_key: "asc"}
          }
        }
      }
    },
    foreword: {
      showURNButton: false,
      showViewOptionsButton: true
    },
    home: {
      bannerImage: {
        altTexts: {
          sv: "Svartvitt fotografi av 34-årig Georg Henrik von Wright i vit skjorta och svart slips (detalj)"
        },
        intrinsicSize: {
          height: 713,
          width: 1920
        },
        orientationPortrait: false,
        alternateSources: [
          {
            srcset: "assets/images/vonwright_1920x713.avif 1920w",
            type: "image/avif"
          },
          {
            srcset: "assets/images/vonwright_1920x713.jpg 1920w",
            type: "image/jpeg"
          }
        ],
        URL: "assets/images/vonwright_1920x713.jpg"
      },
      portraitOrientationSettings: {
        imagePlacement: {
          onRight: false,
          squareCroppedVerticalOffset: "10%"
        },
        siteTitleOnImageOnSmallScreens: false
      },
      showContentGrid: false,
      showFooter: true,
      showSearchbar: false
    },
    index: {
      keywords: {
        maxFetchSize: 500,
        showFilter: true,
        publishedStatus: 2
      },
      persons: {
        database: "elastic",
        maxFetchSize: 500,
        showFilter: false,
        publishedStatus: 2
      },
      places: {
        maxFetchSize: 500,
        showFilter: false,
        publishedStatus: 2
      },
      works: {
        publishedStatus: 2
      }
    },
    introduction: {
      hasSeparateTOC: true,
      showTextDownloadButton: true,
      showURNButton: false,
      showViewOptionsButton: true,
      viewOptions: {
        personInfo: false,
        placeInfo: false,
        workInfo: false,
        paragraphNumbering: true,
        pageBreakEdition: false
      }
    },
    mediaCollection: {
      showURNButton: false
    },
    text: {
      defaultViews: ["readingtext", "comments"],
      defaultViewOptions: ["comments"],
      showTextDownloadButton: true,
      showURNButton: false,
      showViewOptionsButton: true,
      viewOptions: {
        comments: true,
        personInfo: true,
        placeInfo: true,
        emendations: true,
        normalisations: true,
        workInfo: true,
        abbreviations: false,
        paragraphNumbering: true,
        pageBreakOriginal: true,
        pageBreakEdition: false
      },
      variantViewOptions: {
        showVariationTypeOption: false,
        defaultVariationType: "all"
      },
      viewTypes: {
        showAll: true,
        readingtext: true,
        comments: true,
        facsimiles: true,
        manuscripts: false,
        variants: false,
        illustrations: false,
        legend: false,
        metadata: false
      },
      viewTypeDisabledCollections: {
        readingtext: [],
        comments: [],
        facsimiles: [],
        manuscripts: [],
        variants: [],
        illustrations: [],
        legend: [],
        metadata: []
      }
    },
    title: {
      loadContentFromMarkdown: false,
      showURNButton: false,
      showViewOptionsButton: true
    }
  },
  component: {
    collectionSideMenu: {
      sortableCollectionsAlphabetical: [],
      sortableCollectionsChronological: [],
      sortableCollectionsCategorical: [],
      categoricalSortingPrimaryKey: "",
      categoricalSortingSecondaryKey: ""
    },
    contentGrid: {
      includeArticles: false,
      includeEbooks: false,
      includeMediaCollection: false,
      mediaCollectionCoverURL: "",
      mediaCollectionCoverAltTexts: {
        sv: "Alt-text"
      },
      showTitles: true
    },
    facsimiles: {
      imageQuality: 4,
      showTitle: false
    },
    mainSideMenu: {
      items: {
        about: true,
        articles: false,
        ebooks: false,
        collections: true,
        mediaCollections: false,
        indexKeywords: true,
        indexPersons: true,
        indexPlaces: true,
        indexWorks: true,
        search: true,
        cookiePolicy: true,
        termsOfUse: false,
        privacyPolicy: false,
        accessibilityStatement: false,
      },
      defaultExpanded: false,
      ungroupArticles: false,
      ungroupIndices: false
    },
    manuscripts: {
      showTitle: true,
      showNormalizedToggle: true,
      showOpenLegendButton: true
    },
    topMenu: {
      showAboutButton: true,
      showContentButton: true,
      showElasticSearchButton: true,
      showLanguageButton: false
    },
    variants: {
      showOpenLegendButton: true
    }
  },
  modal: {
    downloadTexts: {
      introductionFormats: {
        xml: true,
        html: false,
        xhtml: false,
        txt: false,
        print: true
      },
      readingTextFormats: {
        xml: true,
        html: false,
        xhtml: false,
        txt: false,
        print: true
      },
      commentsFormats: {
        xml: true,
        html: false,
        xhtml: false,
        txt: false,
        print: true
      },
      manuscriptsFormats: {
        xml: false,
        html: false,
        xhtml: false,
        txt: false,
        print: true
      }
    },
    fullscreenImageViewer: {
      imageQuality: 4
    },
    referenceData: {
      URNResolverURL: "https://urn.fi/",
    },
    namedEntity: {
      showAliasAndPrevLastName: false,
      showArticleData: false,
      showCityRegionCountry: true,
      showDescriptionLabel: false,
      showGalleryOccurrences: false,
      showMediaData: false,
      showOccupation: false,
      showOccurrences: true,
      showType: false,
      useSimpleWorkMetadata: false
    }
  }
}
