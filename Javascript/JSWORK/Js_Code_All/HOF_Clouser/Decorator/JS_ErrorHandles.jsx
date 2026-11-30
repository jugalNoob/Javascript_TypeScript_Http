function errorHandle(fn) {
  return function (...args) {
    try {
      return fn(...args);   // ✅ execute once
    } catch (error) {
      console.error('❌ Error caught:', error.message);
      return null;
    }
  };
}

function checkError() {
  if (18 !== 19) {
    throw new Error('show error');
  }
}

const handles = errorHandle(checkError);
handles();






🚀 Bonus: async version (VERY important in Node.js)
const asyncSafe = fn => async (...args) => {
  try {
    return await fn(...args);
  } catch (e) {
    console.error('Async error:', e.message);
    return null;
  }
};


If you want:

express middleware version

retry wrapper

fallback default value

error + logging + metrics combo