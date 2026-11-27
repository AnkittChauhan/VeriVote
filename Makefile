.PHONY: start stop dev status logs restart

start:
	@./start.sh

stop:
	@./stop.sh

dev:
	@./dev.sh

status:
	@./status.sh

restart:
	@./stop.sh && ./start.sh

logs:
	@tail -f server.log
