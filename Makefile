.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1769 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1769 demo
grafico:
	./bin/ara1769 grafico assets/grafico.svg
serve:
	./bin/ara1769 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1769 grafico /tmp/ara1769-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1769-grafico-check.svg
	./bin/ara1769 demo > /dev/null
	./bin/ara1769 team exemplo/time.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
