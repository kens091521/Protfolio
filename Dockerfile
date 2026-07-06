# 使用官方 Node.js LTS 映像
FROM node:20-alpine

# 設定工作目錄
WORKDIR /app

# 複製 package.json 和 package-lock.json
COPY package*.json ./

# 安裝依賴
RUN npm install

# 複製所有專案檔案
COPY . .

# 編譯 Next.js 專案
RUN npm run build

# 預設執行 Next.js 應用（production 模式）
CMD ["npm", "start"]

# metadata
LABEL org.opencontainers.image.title="PORTFOLIO"
