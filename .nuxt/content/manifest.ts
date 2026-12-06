export const checksums = {
  "blog": "v3.5.0--figxY55SBYXXjHjhNgoEuc3U6ldfCZEVL4LZ6GXkyCs"
}
export const checksumsStructure = {
  "blog": "figxY55SBYXXjHjhNgoEuc3U6ldfCZEVL4LZ6GXkyCs"
}

export const tables = {
  "blog": "_content_blog",
  "info": "_content_info"
}

export default {
  "blog": {
    "type": "page",
    "fields": {
      "id": "string",
      "title": "string",
      "author": "string",
      "body": "json",
      "cover": "string",
      "date": "date",
      "description": "string",
      "extension": "string",
      "meta": "json",
      "navigation": "json",
      "path": "string",
      "seo": "json",
      "stem": "string",
      "tags": "json",
      "updatedAt": "date"
    }
  },
  "info": {
    "type": "data",
    "fields": {}
  }
}