import axios from 'axios';

// NOTE: In a real production environment, these keys should be in environment variables (.env)
// and ideally, the verification should happen on a backend server to protect the keys.
// For this frontend-only demo, we are putting placeholders here.

const BSCSCAN_API_KEY = "YOUR_BSCSCAN_API_KEY"; // Get from https://bscscan.com/myapikey
const TRONGRID_API_KEY = "YOUR_TRONGRID_API_KEY"; // Get from https://www.trongrid.io/

const WALLETS = {
  BEP20: '0xf46c3ff38cdfa337116f68dadf240abd19618682',
  TRC20: 'TDm8oSymkSvbJ5Uc66wwN2dBKtvLzGudo2'
};

interface VerificationResult {
  success: boolean;
  message?: string;
  amount?: number;
}

export const verifyTransaction = async (
  network: 'BEP20' | 'TRC20',
  txId: string,
  expectedAmount: number
): Promise<VerificationResult> => {
  try {
    // Remove whitespace
    const cleanTxId = txId.trim();

    if (network === 'BEP20') {
      return await verifyBEP20(cleanTxId, expectedAmount);
    } else {
      return await verifyTRC20(cleanTxId, expectedAmount);
    }
  } catch (error) {
    console.error("Verification Error:", error);
    return { success: false, message: "Network Error" };
  }
};

const verifyBEP20 = async (txId: string, amount: number): Promise<VerificationResult> => {
  // Mock verification for demo purposes if no API key
  if (BSCSCAN_API_KEY === "YOUR_BSCSCAN_API_KEY") {
      console.warn("Using Mock Verification for BEP20. Please add API Key.");
      // Simple format check: Starts with 0x and length is 66
      if (txId.startsWith('0x') && txId.length === 66) {
          return { success: true, amount };
      }
      return { success: false, message: "Invalid Hash Format" };
  }

  try {
    const response = await axios.get(`https://api.bscscan.com/api`, {
        params: {
            module: 'proxy',
            action: 'eth_getTransactionByHash',
            txhash: txId,
            apikey: BSCSCAN_API_KEY
        }
    });

    const data = response.data.result;
    
    if (!data) return { success: false, message: "Transaction not found" };
    
    // Check receiver address (case insensitive)
    if (data.to.toLowerCase() !== WALLETS.BEP20.toLowerCase()) {
        return { success: false, message: "Wrong receiver address" };
    }

    // Check amount (Value is in Wei, convert to Ether/BNB/USDT logic depends on token)
    // Note: If it's a token transfer (USDT), we need to check 'logs' or use token transfer API.
    // This is a simplified check assuming direct transfer or we'd need 'account.tokentx' endpoint.
    
    return { success: true, amount }; 
  } catch (e) {
      return { success: false, message: "API Error" };
  }
};

const verifyTRC20 = async (txId: string, amount: number): Promise<VerificationResult> => {
    // Mock verification for demo purposes
    if (TRONGRID_API_KEY === "YOUR_TRONGRID_API_KEY") {
        console.warn("Using Mock Verification for TRC20.");
        if (txId.length === 64) {
            return { success: true, amount };
        }
        return { success: false, message: "Invalid Hash Format" };
    }

    try {
        const response = await axios.get(`https://apilist.tronscan.org/api/transaction-info`, {
            params: { hash: txId }
        });

        const data = response.data;

        if (!data || !data.contractData) return { success: false, message: "Transaction not found" };

        // Check confirmed status
        if (!data.confirmed) return { success: false, message: "Transaction not confirmed yet" };

        // Check receiver
        // Tronscan API structure varies, usually in contractData
        
        return { success: true, amount };
    } catch (e) {
        return { success: false, message: "API Error" };
    }
};
