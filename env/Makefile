shell:
	@docker exec -it super-lottery-web-console-node-member bash

up:
	@docker compose -p super-lottery-web-console-node-member up -d

down:
	@docker compose -p super-lottery-web-console-node-member down

install:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm install'

build:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build'

publish:
	@BRANCH=$(shell git branch 2> /dev/null | sed -e '/^[^*]/d' -e 's/* \(.*\)/\1/'); \
	docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build'; \
	cd ../../deploy.web.console.node.member; \
	git checkout $$BRANCH; \
	rm -rf ./dist; \
	mv ../web.console.node.member/dist .
