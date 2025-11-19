// 测试自动售货系统
const { Product, SellingMachine } = require('./vending-machine.js');

console.log('🧪 开始测试自动售货系统...\n');

// 创建售货机实例
const machine = new SellingMachine();

// 测试1: 列出商品
console.log('📋 测试1: 列出所有商品');
machine.listProducts();
console.log('\n');

// 测试2: 购买商品 - 成功案例
console.log('🛒 测试2: 购买商品 - 成功案例');
console.log('购买 2 瓶可口可乐，支付 10 元:');
machine.sellProduct('可口可乐', 2, 10);
console.log('\n');

// 测试3: 购买商品 - 库存不足
console.log('🛒 测试3: 购买商品 - 库存不足');
console.log('尝试购买 20 瓶矿泉水:');
machine.sellProduct('矿泉水', 20, 50);
console.log('\n');

// 测试4: 购买商品 - 金额不足
console.log('🛒 测试4: 购买商品 - 金额不足');
console.log('尝试购买 1 包薯片，只支付 3 元:');
machine.sellProduct('薯片', 1, 3);
console.log('\n');

// 测试5: 购买商品 - 商品不存在
console.log('🛒 测试5: 购买商品 - 商品不存在');
console.log('尝试购买不存在的商品:');
machine.sellProduct('奶茶', 1, 10);
console.log('\n');

// 测试6: 补货
console.log('📦 测试6: 补货操作');
console.log('给薯片补货 5 件:');
machine.restock('薯片', 5);
console.log('\n');

// 测试7: 补货不存在的商品
console.log('📦 测试7: 补货不存在的商品');
console.log('尝试给不存在的商品补货:');
machine.restock('奶茶', 10);
console.log('\n');

// 测试8: 查看最终状态
console.log('📊 测试8: 查看最终商品状态');
machine.listProducts();
console.log('\n');

console.log('✅ 测试完成！');