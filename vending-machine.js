// 自动售货系统 - 商品类
class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // 获取商品信息
    getInfo() {
        return `${this.name} - 价格: ¥${this.price} - 库存: ${this.stock}`;
    }

    // 减少库存
    reduceStock(quantity) {
        if (this.stock >= quantity) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }

    // 增加库存
    addStock(quantity) {
        this.stock += quantity;
    }
}

// 自动售货机类
class SellingMachine {
    constructor() {
        this.products = [];
        this.initializeProducts();
    }

    // 初始化商品
    initializeProducts() {
        this.products = [
            new Product('可口可乐', 3.5, 10),
            new Product('雪碧', 3.5, 8),
            new Product('矿泉水', 2.0, 15),
            new Product('薯片', 5.0, 6),
            new Product('巧克力', 4.5, 12),
            new Product('饼干', 3.0, 9)
        ];
    }

    // 列出所有商品
    listProducts() {
        console.log('=== 售货机商品列表 ===');
        if (this.products.length === 0) {
            console.log('暂无商品');
            return;
        }
        
        this.products.forEach((product, index) => {
            console.log(`${index + 1}. ${product.getInfo()}`);
        });
        console.log('========================');
    }

    // 补货
    restock(productName, quantity) {
        const product = this.products.find(p => p.name === productName);
        if (product) {
            product.addStock(quantity);
            console.log(`✅ ${productName} 补货成功，增加 ${quantity} 件，当前库存: ${product.stock}`);
            return true;
        } else {
            console.log(`❌ 未找到商品: ${productName}`);
            return false;
        }
    }

    // 销售商品
    sellProduct(productName, quantity, money) {
        const product = this.products.find(p => p.name === productName);
        
        if (!product) {
            console.log(`❌ 未找到商品: ${productName}`);
            return false;
        }

        if (product.stock < quantity) {
            console.log(`❌ 库存不足！${productName} 当前库存: ${product.stock}，需要: ${quantity}`);
            return false;
        }

        const totalPrice = product.price * quantity;
        
        if (money < totalPrice) {
            console.log(`❌ 金额不足！需要: ¥${totalPrice}，支付: ¥${money}，还差: ¥${(totalPrice - money).toFixed(2)}`);
            return false;
        }

        // 扣除库存
        product.reduceStock(quantity);
        const change = money - totalPrice;
        
        console.log(`✅ 购买成功！`);
        console.log(`   商品: ${productName} x${quantity}`);
        console.log(`   总价: ¥${totalPrice}`);
        console.log(`   支付: ¥${money}`);
        console.log(`   找零: ¥${change.toFixed(2)}`);
        console.log(`   剩余库存: ${product.stock}`);
        
        return true;
    }

    // 获取商品列表（用于界面显示）
    getProductsForDisplay() {
        return this.products.map((product, index) => ({
            id: index + 1,
            name: product.name,
            price: product.price,
            stock: product.stock
        }));
    }
}

// 控制台操作界面
class VendingMachineConsole {
    constructor() {
        this.machine = new SellingMachine();
    }

    // 显示菜单
    showMenu() {
        console.log('\n🏪 自动售货机系统');
        console.log('1. 查看商品列表');
        console.log('2. 购买商品');
        console.log('3. 补货');
        console.log('4. 退出');
        console.log('==================');
    }

    // 处理用户输入
    async handleUserInput() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const question = (prompt) => new Promise(resolve => readline.question(prompt, resolve));

        while (true) {
            this.showMenu();
            const choice = await question('请选择操作 (1-4): ');

            switch (choice) {
                case '1':
                    this.machine.listProducts();
                    break;
                
                case '2':
                    await this.handlePurchase();
                    break;
                
                case '3':
                    await this.handleRestock();
                    break;
                
                case '4':
                    console.log('感谢使用自动售货机系统！');
                    readline.close();
                    return;
                
                default:
                    console.log('❌ 无效选择，请重新输入！');
            }
            
            console.log('\n按回车键继续...');
            await question('');
        }
    }

    // 处理购买
    async handlePurchase() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });
        const question = (prompt) => new Promise(resolve => readline.question(prompt, resolve));

        this.machine.listProducts();
        
        const productName = await question('请输入商品名称: ');
        const quantity = parseInt(await question('请输入购买数量: '));
        const money = parseFloat(await question('请输入支付金额: '));

        this.machine.sellProduct(productName, quantity, money);
        readline.close();
    }

    // 处理补货
    async handleRestock() {
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });
        const question = (prompt) => new Promise(resolve => readline.question(prompt, resolve));

        this.machine.listProducts();
        
        const productName = await question('请输入要补货的商品名称: ');
        const quantity = parseInt(await question('请输入补货数量: '));

        this.machine.restock(productName, quantity);
        readline.close();
    }
}

// 如果直接运行此文件，启动控制台界面
if (require.main === module) {
    const console = new VendingMachineConsole();
    console.handleUserInput().catch(console.error);
}

// 导出类供其他模块使用
module.exports = { Product, SellingMachine, VendingMachineConsole };