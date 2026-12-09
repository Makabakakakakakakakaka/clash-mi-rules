// Sha Niu Global Routing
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
    "DOMAIN-SUFFIX,metaaivm.com,性价比机场",
    "DOMAIN-SUFFIX,meta.ai,性价比机场",
    "DOMAIN-SUFFIX,meta.com,性价比机场",
    "DOMAIN-SUFFIX,facebook.net,性价比机场",
    "DOMAIN-SUFFIX,fbsbx.com,性价比机场",
    "DOMAIN-SUFFIX,tfbnw.net,性价比机场",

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
    "DOMAIN-SUFFIX,gemini.google,性价比机场",
    "DOMAIN-SUFFIX,ai.google.dev,性价比机场",

    // Instagram / Meta
    "DOMAIN-SUFFIX,instagram.com,性价比机场",
    "DOMAIN-SUFFIX,cdninstagram.com,性价比机场",
    "DOMAIN-SUFFIX,fbcdn.net,性价比机场",
    "DOMAIN-SUFFIX,graph.facebook.com,性价比机场",
    "DOMAIN-SUFFIX,facebook.com,性价比机场",
    "DOMAIN-SUFFIX,threads.net,性价比机场",
    "DOMAIN-SUFFIX,threads.com,性价比机场",

    // Google / YouTube
    "DOMAIN-SUFFIX,google.com,性价比机场",
    "DOMAIN-SUFFIX,googleapis.com,性价比机场",
    "DOMAIN-SUFFIX,gstatic.com,性价比机场",
    "DOMAIN-SUFFIX,googleusercontent.com,性价比机场",
    "DOMAIN-SUFFIX,youtube.com,性价比机场",
    "DOMAIN-SUFFIX,youtu.be,性价比机场",
    "DOMAIN-SUFFIX,ytimg.com,性价比机场",
    "DOMAIN-SUFFIX,googlevideo.com,性价比机场",
    "DOMAIN-SUFFIX,ggpht.com,性价比机场",

    // Other AI services
    "DOMAIN-SUFFIX,claude.ai,性价比机场",
    "DOMAIN-SUFFIX,anthropic.com,性价比机场",
    "DOMAIN-SUFFIX,perplexity.ai,性价比机场",
    "DOMAIN-SUFFIX,poe.com,性价比机场",
    "DOMAIN-SUFFIX,huggingface.co,性价比机场",
    "DOMAIN-SUFFIX,midjourney.com,性价比机场",
    "DOMAIN-SUFFIX,character.ai,性价比机场",

    // Messaging / social
    "DOMAIN-SUFFIX,telegram.org,性价比机场",
    "DOMAIN-SUFFIX,t.me,性价比机场",
    "DOMAIN-SUFFIX,whatsapp.com,性价比机场",
    "DOMAIN-SUFFIX,whatsapp.net,性价比机场",
    "DOMAIN-SUFFIX,wa.me,性价比机场",
    "DOMAIN-SUFFIX,signal.org,性价比机场",
    "DOMAIN-SUFFIX,discord.com,性价比机场",
    "DOMAIN-SUFFIX,discord.gg,性价比机场",
    "DOMAIN-SUFFIX,discordapp.com,性价比机场",
    "DOMAIN-SUFFIX,discordapp.net,性价比机场",
    "DOMAIN-SUFFIX,discord.media,性价比机场",
    "DOMAIN-SUFFIX,reddit.com,性价比机场",
    "DOMAIN-SUFFIX,redd.it,性价比机场",
    "DOMAIN-SUFFIX,redditmedia.com,性价比机场",
    "DOMAIN-SUFFIX,redditstatic.com,性价比机场",
    "DOMAIN-SUFFIX,snapchat.com,性价比机场",
    "DOMAIN-SUFFIX,pinterest.com,性价比机场",
    "DOMAIN-SUFFIX,linkedin.com,性价比机场",
    "DOMAIN-SUFFIX,tumblr.com,性价比机场",
    "DOMAIN-SUFFIX,line.me,性价比机场",
    "DOMAIN-SUFFIX,line-apps.com,性价比机场",

    // Video / music
    "DOMAIN-SUFFIX,twitch.tv,性价比机场",
    "DOMAIN-SUFFIX,twitchcdn.net,性价比机场",
    "DOMAIN-SUFFIX,jtvnw.net,性价比机场",
    "DOMAIN-SUFFIX,ttvnw.net,性价比机场",
    "DOMAIN-SUFFIX,spotify.com,性价比机场",
    "DOMAIN-SUFFIX,spotifycdn.com,性价比机场",
    "DOMAIN-SUFFIX,scdn.co,性价比机场",
    "DOMAIN-SUFFIX,netflix.com,性价比机场",
    "DOMAIN-SUFFIX,nflxvideo.net,性价比机场",
    "DOMAIN-SUFFIX,nflximg.net,性价比机场",
    "DOMAIN-SUFFIX,nflxext.com,性价比机场",
    "DOMAIN-SUFFIX,nflxso.net,性价比机场",
    "DOMAIN-SUFFIX,disneyplus.com,性价比机场",
    "DOMAIN-SUFFIX,dssott.com,性价比机场",
    "DOMAIN-SUFFIX,hulu.com,性价比机场",
    "DOMAIN-SUFFIX,max.com,性价比机场",

    // Knowledge / news / search
    "DOMAIN-SUFFIX,wikipedia.org,性价比机场",
    "DOMAIN-SUFFIX,wikimedia.org,性价比机场",
    "DOMAIN-SUFFIX,wiktionary.org,性价比机场",
    "DOMAIN-SUFFIX,archive.org,性价比机场",
    "DOMAIN-SUFFIX,duckduckgo.com,性价比机场",
    "DOMAIN-SUFFIX,medium.com,性价比机场",
    "DOMAIN-SUFFIX,bbc.com,性价比机场",
    "DOMAIN-SUFFIX,bbc.co.uk,性价比机场",
    "DOMAIN-SUFFIX,nytimes.com,性价比机场",
    "DOMAIN-SUFFIX,wsj.com,性价比机场",
    "DOMAIN-SUFFIX,bloomberg.com,性价比机场",
    "DOMAIN-SUFFIX,reuters.com,性价比机场",
    "DOMAIN-SUFFIX,theguardian.com,性价比机场",
    "DOMAIN-SUFFIX,economist.com,性价比机场",
    "DOMAIN-SUFFIX,ft.com,性价比机场",

    // Developer / cloud / productivity
    "DOMAIN-SUFFIX,github.com,性价比机场",
    "DOMAIN-SUFFIX,githubusercontent.com,性价比机场",
    "DOMAIN-SUFFIX,githubassets.com,性价比机场",
    "DOMAIN-SUFFIX,github.io,性价比机场",
    "DOMAIN-SUFFIX,gitlab.com,性价比机场",
    "DOMAIN-SUFFIX,bitbucket.org,性价比机场",
    "DOMAIN-SUFFIX,vercel.app,性价比机场",
    "DOMAIN-SUFFIX,netlify.app,性价比机场",
    "DOMAIN-SUFFIX,workers.dev,性价比机场",
    "DOMAIN-SUFFIX,pages.dev,性价比机场",
    "DOMAIN-SUFFIX,dropbox.com,性价比机场",
    "DOMAIN-SUFFIX,dropboxapi.com,性价比机场",
    "DOMAIN-SUFFIX,dropboxusercontent.com,性价比机场",
    "DOMAIN-SUFFIX,notion.so,性价比机场",
    "DOMAIN-SUFFIX,notion.site,性价比机场",
    "DOMAIN-SUFFIX,figma.com,性价比机场",
    "DOMAIN-SUFFIX,canva.com,性价比机场",
    "DOMAIN-SUFFIX,zoom.us,性价比机场",
    "DOMAIN-SUFFIX,slack.com,性价比机场",
    "DOMAIN-SUFFIX,proton.me,性价比机场",
    "DOMAIN-SUFFIX,protonmail.com,性价比机场",
    "DOMAIN-SUFFIX,tuta.com,性价比机场",
    "DOMAIN-SUFFIX,tutanota.com,性价比机场",

    // Everything else direct
    "MATCH,DIRECT"
  ];
  return config;
}
