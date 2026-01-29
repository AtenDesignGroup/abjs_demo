// Synchronous IP range check
console.log('[IP Range Condition] Checking IP...');

try {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', '/api/ip-check', false); // false = synchronous
  xhr.send(null);

  if (xhr.status === 200) {
    var data = JSON.parse(xhr.responseText);
    var result = data.isInRange === true;
    console.log('[IP Range Condition] Result:', result);
    return result;
  } else {
    console.log('[IP Range Condition] API error:', xhr.status);
    return false;
  }
} catch (e) {
  console.log('[IP Range Condition] Error:', e.message);
  return false;
}
