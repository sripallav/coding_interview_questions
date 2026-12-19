public class palindrome {
    public static void main(String [] args){

        String str = "madam";

        String rev = "";

        for(int i=str.length()-1;i >=0;i--){

            char ch = str.charAt(i);

            rev = rev + ch;
            
        }

        if(str.equals(rev)){

            System.out.print("palindrome");
        }
        else{

            System.out.print("not a palindrome");
        }

    
    }
    
}
