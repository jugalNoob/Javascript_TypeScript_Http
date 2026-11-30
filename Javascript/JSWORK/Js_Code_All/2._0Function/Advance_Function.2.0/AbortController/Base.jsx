Real Production Example
const controller = new AbortController();

setTimeout(() => controller.abort(), 3000);

await fetch(url, {
   signal: controller.signal
});

If API hangs for 3 seconds:

request cancelled
memory saved
threads freed
server protected

Very important in scalable backend systems.