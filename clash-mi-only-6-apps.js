function main(config) {
  config.rules = [
    // Local / private network direct
    "DOMAIN-SUFFIX,local,DIRECT",
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",

    // Muse
    "DOMAIN-SUFFIX,muse.ai,性价比机场",
    "DOMAIN-SUFFIX,meta.ai,性价比机场",
    "DOMAIN-SUFFIX,meta.com,性价比机场",

    // X
    "DOMAIN-SUFFIX,x.com,性价比机场",
    "DOMAIN-SUFFIX,twitter.com,性价比机场",
    "DOMAIN-SUFFIX,twimg.com,性价比机场",
    "DOMAIN-SUFFIX,t.co,性价比机场",

    // ChatGPT
    "DOMAIN-SUFFIX,chatgpt.com,性价比机场",
    "DOMAIN-SUFFIX,openai.com,性价比机场",
    "DOMAIN-SUFFIX,oaistatic.com,性价比机场",
    "DOMAIN-SUFFIX,oaiusercontent.com,性价比机场",

    // Grok
    "DOMAIN-SUFFIX,grok.com,性价比机场",
    "DOMAIN-SUFFIX,x.ai,性价比机场",

    // Gemini
    "DOMAIN-SUFFIX,gemini.google.com,性价比机场",
    "DOMAIN-SUFFIX,gemini.google,性价比机场",
    "DOMAIN-SUFFIX,aistudio.google.com,性价比机场",
    "DOMAIN-SUFFIX,ai.google.dev,性价比机场",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,性价比机场",
    "DOMAIN-SUFFIX,accounts.google.com,性价比机场",

    // Instagram
    "DOMAIN-SUFFIX,instagram.com,性价比机场",
    "DOMAIN-SUFFIX,cdninstagram.com,性价比机场",
    "DOMAIN-SUFFIX,fbcdn.net,性价比机场",
    "DOMAIN-SUFFIX,graph.facebook.com,性价比机场",
    "DOMAIN-SUFFIX,facebook.com,性价比机场",

    // Everything else direct
    "MATCH,DIRECT"
  ];
  return config;
}
