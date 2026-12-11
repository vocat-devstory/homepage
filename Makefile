.PHONY: help install dev check build preview clean

# 서버를 띄운 뒤 브라우저로 열 경로
OPEN_PATH ?= /design-system

help: ## 명령어 목록
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "}; {printf "  %-10s %s\n", $$1, $$2}'

install: ## 의존성 설치
	npm install

dev: ## 개발 서버를 띄우고 브라우저로 열기 (http://localhost:4321)
	npm run dev -- --open $(OPEN_PATH)

check: ## 타입 검사
	npm run check

build: ## 타입 검사 후 dist/로 빌드
	npm run build

preview: ## 빌드 결과 미리보기 서버를 띄우고 브라우저로 열기 (http://localhost:4321)
	npm run preview -- --open $(OPEN_PATH)

clean: ## 빌드 산출물 삭제
	rm -rf dist .astro
