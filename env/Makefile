shell:
	@docker exec -it super-lottery-web-console-node-member bash

up:
	@docker compose -p super-lottery-web-console-node-member up -d

down:
	@docker compose -p super-lottery-web-console-node-member down

install:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm install'

build-develop:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build:develop'

build-testing:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build:testing'

publish-develop:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build:develop'; \
	cd ../../deploy.web.console.node.member; \
	git checkout develop; \
	rm -rf ./dist; \
	mv ../web.console.node.member/dist .

publish-testing:
	@docker exec -it super-lottery-web-console-node-member bash -c 'cd /app; npm run build:testing'; \
	cd ../../deploy.web.console.node.member; \
	git checkout testing; \
	rm -rf ./dist; \
	mv ../web.console.node.member/dist .
